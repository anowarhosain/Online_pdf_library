import type { BookAttachmentModel } from "./BookAttachmentModel";

export interface BookModel {
  id: number;
  title: string;
  price: number;
  discountPercent?: number;
  priceBeforeDiscount?: number;
  categoryId: number;
  publisherId: number;
  authorId: number;
  edition?: string;
  volume?: number;
  shortDescription?: string;
  details?: string;
  coverPhotoUrl?: string;
<<<<<<< HEAD
  pdfUrl?: string;
=======
>>>>>>> 61738a237ed964749ec4f7086c0466185aadcdc0
  publishDate?: string;    
  registerDate: string;
  registeredBy: number;
  status: number;
  category: string;
  publisher: string;
  author: string;
  registeredUser: string;
  features: string[];
  bookAttachments: BookAttachmentModel[];
}