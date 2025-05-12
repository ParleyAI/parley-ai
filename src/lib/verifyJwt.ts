"use server"

import { env } from "@/env";
import * as jose from "jose";

export const verifyJwt = async (token: string) => {
    try {
        const secret = new TextEncoder().encode(env.JWT_SECRET as string);
        const { payload } = await jose.jwtVerify(token, secret);

        return payload;
    } catch (error) {
        console.error("JWT verification failed:", error);
        return null;
    }
};

export const signJwt = async (payload: object, jwtPayload?: jose.JWTPayload) => {
    try {
        const secret = new TextEncoder().encode(env.JWT_SECRET as string);
        const token = await new jose.SignJWT({
            ...payload,
            ...jwtPayload
        })
            .setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setIssuer("https://parleyai.net")
            .setAudience("https://parleyai.net/widget")
            .sign(secret);

        return token;
    } catch (error) {
        console.error("JWT creation failed:", error);
        return null;
    }
}