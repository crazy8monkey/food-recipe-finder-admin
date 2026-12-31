import BaseAPIClient from "./base-client";
import { Brand, BrandDetail, SaveBrand } from "../domain/model/brand";

export default class BrandClient extends BaseAPIClient<any> {
    constructor() {
        super('/brands')
    }

    async getList(): Promise<Brand[]> {
        return await this.get<Brand[]>('').then((response) => response.data);
    }

    async getItem(id: string): Promise<BrandDetail> {
        return await this.get<BrandDetail>(`/${id}`).then((response) => response.data);
    }

    async createItem(data: SaveBrand): Promise<Brand> {
        return await this.post<Brand>('', data).then((response) => response.data);
    }

    async updateItem(id: string, data: SaveBrand): Promise<Brand> {
        return await this.put<Brand>(`/${id}`, data).then((response) => response.data);
    }

    async remove(id: string): Promise<void> {
        return await this.delete(`/${id}`);
    }
}
