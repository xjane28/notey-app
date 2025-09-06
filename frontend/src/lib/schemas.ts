import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Unesite ispravnu e-poštu'),
  password: z.string().min(1, 'Molio vas unesite lozinku'),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name: z.string().min(2, 'Ime mora imati barem 2 znaka'),
    email: z.string().email('Unesite ispravnu e-poštu'),
    password: z.string().min(8, 'Lozinka mora imati barem 8 znakova'),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, {
    path: ['confirm'],
    message: 'Lozinke se ne podudaraju',
  });
export type RegisterInput = z.infer<typeof registerSchema>;
