import { Brand, BrandDetail, SaveBrand } from "../model/brand";

export interface IBrandRepository {
    getList(): Promise<Brand[]>
    getItem(id: string): Promise<BrandDetail>
    createItem(data: SaveBrand): Promise<Brand>
    updateItem(id: string, data: SaveBrand): Promise<Brand>
    remove(id: string): Promise<void>
}
