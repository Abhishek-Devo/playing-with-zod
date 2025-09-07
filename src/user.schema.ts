import {z} from 'zod'

export const userSchema = z.object({
    name:z.string().min(3,"name must be atleast 3 characters long"),

    email:z.email('invalid email'),

    password:z.string().min(6,"password must be 6 character long"),

    age:z.number().min(18,'age must be 18'),

    username:z.string().toLowerCase().trim()
});

export type UserInput = z.infer<typeof userSchema>