import {z} from 'zod';

// zod = ts first schema validation library
// langchain = zod to define the exact shape of the ai output and validate it before returning it to the user

export const MovieSchema = z.object({
    title: z.string().describe('Movie Title'),
    genre : z.array(z.string()).describe('List of genre'),
    year : z.number().describe('Release year of the movie'),
    cast : z.array(z.string()).describe('Top 3 cast memebers of the movie'),
    reason : z.string().describe("Why this matches with user's mood?"),
    rating : z.number().min(1).max(10).describe('IMDB style rating of the movie on the scale of 10'),
})

export const RecommendationSchema = z.object({
    movies : z.array(MovieSchema).describe('List of recommended movies')
})

export type Movie = z.infer<typeof MovieSchema>
export type Recommendation = z.infer<typeof RecommendationSchema>