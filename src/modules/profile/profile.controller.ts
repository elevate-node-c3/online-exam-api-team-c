import { Request, Response } from "express";
import { profileService } from "./profile.services";
import { asyncHandler } from "../../utils/asyncHandler";

export const getProfile = asyncHandler(
  async (req: Request, res: Response) => {
    const user = await profileService.getProfile(
      (req as any).user
    );

    res.status(200).json({
      data: user,
    });
  }
);