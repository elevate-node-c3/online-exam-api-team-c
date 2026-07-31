import { JwtPayload } from "jsonwebtoken"
import 'dotenv/config'//to access env variables
import { IUser } from "@modules/auth/auth.service"
import { userRepository } from "DB/repos/user.repo"
import { ApiError } from "utils/errors/ApiError"
import { verifyToken } from "utils/secuirty/token"
import {Request,Response, NextFunction } from "express"
import { asyncHandler } from "utils/asyncHandler"


export enum TokenTypesEnum {
  ACCESS = "access",
  REFRESH = "refresh"
}

export interface AuthRequest extends Request {
  user?: IUser
}//extend express request to include user property because we will add user data to request object after authentication.

const userModel = new userRepository()

export const decodeToken = async ({
  authorization="",
  tokenTypes=TokenTypesEnum.ACCESS//default token type is access
}: {
  authorization?: string,
  tokenTypes?: TokenTypesEnum
}) => {
  
  if (!authorization) {
    throw ApiError.unauthorized()
  }
  if (!authorization.startsWith(process.env.BEARER as string)) {
    throw ApiError.unauthorized()
  }
  const token= authorization.split(" ")[1] as string //split by space and get the second part
  const payload:JwtPayload = verifyToken({
    token,
    signature: tokenTypes == TokenTypesEnum.ACCESS  
   ? process.env.ACCESS_SIGNITURE as string
   : process.env.REFRESH_SIGNITURE as string
  })
const user = await userModel.findById({ id: payload._id })
  if (!user) {
    throw ApiError.unauthorized()   
}
 if (!user?.isVerified) {
  throw ApiError.unauthorized()
}
return user
}

export const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const data = await decodeToken({
    authorization: req.headers.authorization as string,
    tokenTypes: TokenTypesEnum.ACCESS
  })
   req.user = data//old request object + user data
  //OR
  res.locals.user = data//store user data in res.locals to access it in controller
  next()  
}


export const authenticate = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(
        401,
        "Unauthorized: Token is missing or invalid"
      );
    }

    const token = authHeader.split(" ")[1];

    const decoded = verifyToken({
      token,
      signature:
        process.env.JWT_SECRET || "your_default_secret",
    });

    if (!decoded) {
      throw new ApiError(
        401,
        "Unauthorized: Invalid or expired token"
      );
    }

    (req as any).user = decoded;

    next();
  }
);