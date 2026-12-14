import z from "zod/v4";

// MDX header schema

export const TeamMetadataSchema = z.object({
  name: z.string(),
  role: z.string(),
  image: z.string(),
  cvLink: z.string().trim().optional(),
  cvLabel: z.enum(["Experience", "CV"]).default("CV"),
});

export const BlogPostMetadataSchema = z.object({
  title: z.string(),
  publishedAt: z.iso.date(),
  summary: z.string(),
  author: z.string(),
  image: z.url().optional(),
  postId: z.string().optional(),
});

export const ProductMetadataSchema = z.object({
  title: z.string(),
  link: z.url().optional(),
  linkText: z.string().default("view"),
  type: z.enum(["product", "open-source"]).default("product"),
  wip: z.coerce.boolean().default(false),
});
