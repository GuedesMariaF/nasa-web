import { z } from "zod";

const diameterInfoSchema = z.object({
  estimated_diameter_min: z.number(),
  estimated_diameter_max: z.number(),
});

const estimatedDiameterSchema = z.object({
  kilometers: diameterInfoSchema,
  meters: diameterInfoSchema,
  miles: diameterInfoSchema,
  feet: diameterInfoSchema,
});

const closeApproachDataSchema = z.object({
  close_approach_date: z.string(),
  close_approach_date_full: z.string(),
  epoch_date_close_approach: z.number(),
  relative_velocity: z.object({
    kilometers_per_second: z.string(),
    kilometers_per_hour: z.string(),
    miles_per_hour: z.string(),
  }),
  miss_distance: z.object({
    astronomical: z.string(),
    lunar: z.string(),
    kilometers: z.string(),
    miles: z.string(),
  }),
  orbiting_body: z.string(),
});



export const asteroidSchema = z.object({
  id: z.string(),
  neo_reference_id: z.string(),
  name: z.string(),
  nasa_jpl_url: z.string(),
  absolute_magnitude_h: z.number(),
  estimated_diameter: estimatedDiameterSchema,
  is_potentially_hazardous_asteroid: z.boolean(),
  close_approach_data: z.array(closeApproachDataSchema),
  is_sentry_object: z.boolean(),
});

export const getFeedResponseSchema = z.object({
  links: z.object({
    next: z.string(),
    prev: z.string(),
    self: z.string(),
  }),
  element_count: z.number(),
  near_earth_objects: z.record(z.string(), z.array(asteroidSchema)),
});

export const getFeedParamsSchema = z.object({
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data deve ser YYYY-MM-DD"),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data deve ser YYYY-MM-DD"),
});


export type DiameterInfo = z.infer<typeof diameterInfoSchema>;
export type Asteroid = z.infer<typeof asteroidSchema>;
export type GetFeedResponse = z.infer<typeof getFeedResponseSchema>;
export type GetFeedParams = z.infer<typeof getFeedParamsSchema>;