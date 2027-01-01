import { IBrandRepository } from "../domain/repository/brand-repository";
import BaseAPIClient from "./base-client";
import { Brand, BrandDetail, SaveBrand } from "../domain/model/brand";

export default class BrandClient extends BaseAPIClient implements IBrandRepository {
    constructor() {
        super('/brands')
    }

    async getList(): Promise<Brand[]> {
        return this.get<Brand[]>('');
    }

    async getItem(id: string): Promise<BrandDetail> {
        return this.get<BrandDetail>(`/${id}`);
    }

    async createItem(data: SaveBrand): Promise<Brand> {
        return this.post<Brand>('', data);
    }

    async updateItem(id: string, data: SaveBrand): Promise<Brand> {
        return this.put<Brand>(`/${id}`, data);
    }

    async remove(id: string): Promise<void> {
        return this.delete(`/${id}`);
    }
}
