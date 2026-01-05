import z from "zod";

export const cekAlamatDTO = z.object({
  kabkota: z.string(),
  provinsi: z.string(),
});
