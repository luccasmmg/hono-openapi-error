import { Hono } from 'hono'
import {
  validator as zValidator,
  resolver,
  describeRoute,
  describeResponse
} from "hono-openapi";
import { z } from "zod";

const app = new Hono()

const successResponseSchema = z.object({
  message: z.string(),
});

const errorResponseSchema = z.object({
  error: z.string(),
});

app.get(
  "/",
  describeResponse(
    async (c) => {
      try {
        return c.json({ message: "Hello Hono!" }, 200);
      } catch (error) {
        return c.json({ error: 'Got an error' }, 400);
      }
    },
    {
      200: {
        description: "Success",
        content: {
          "application/json": {
            vSchema: successResponseSchema,
          },
        },
      },
      400: {
        description: "Error",
        content: {
          "application/json": {
            vSchema: errorResponseSchema,
          },
        },
      },
    },
  ),
);

export default app
