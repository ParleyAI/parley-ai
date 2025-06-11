import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";
import { chatRouter } from "./routers/chat";
import { productRouter } from "./routers/product";
import { userRouter } from "./routers/user";
import { projectRouter } from "./routers/project";
import { blogRouter } from "./routers/blog";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  chat: chatRouter,
  product: productRouter,
  user: userRouter,
  project: projectRouter,
  blog: blogRouter
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);
