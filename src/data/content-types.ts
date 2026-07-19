import type { GalleryCategory, GalleryProject } from "@/src/data/gallery";
import type { ProductCategory } from "@/src/data/products";

export type ManagedProductCategory = ProductCategory & {
  sortOrder: number;
  isActive: boolean;
};

export type ManagedGalleryProject = GalleryProject & {
  sortOrder: number;
  isActive: boolean;
  storagePath: string | null;
};

export type GalleryFilter = {
  id: "all" | GalleryCategory;
  label: string;
};
