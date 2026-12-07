import { z } from "zod";

export const enquirySchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(8).max(20),
  email: z.union([z.string().email(), z.literal("")]).optional(),
  serviceType: z.enum(["Acting Driver", "Travels"]),
  travelType: z.string().max(50).optional(),
  pickupLocation: z.string().trim().min(2).max(250),
  dropLocation: z.string().max(250).optional(),
  startDate: z.string().min(1).max(30),
  pickupTime: z.string().min(1).max(20),
  endDate: z.string().max(30).optional(),
  carBrand: z.string().max(80).optional(),
  carModel: z.string().max(80).optional(),
  transmission: z.string().max(30).optional(),
  remarks: z.string().max(2000).optional()
});
