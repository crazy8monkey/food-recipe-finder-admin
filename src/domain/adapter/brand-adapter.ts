import BrandClient from "../../api/brand-client";
import { Brand, BrandDetail, SaveBrand } from "../model/brand";
import { IBrandRepository } from "../repository/brand-repository";

export default class BrandAdapter implements IBrandRepository {
    private api: BrandClient;

    constructor(api: BrandClient) {
        this.api = api;
    }

    async getList(): Promise<Brand[]> {
        return await this.api.getList();
    }

    async getItem(id: string): Promise<BrandDetail> {
        return await this.api.getItem(id);
    }

    async createItem(data: SaveBrand): Promise<Brand> {
        return await this.api.createItem(data);
    }

    async updateItem(id: string, data: SaveBrand): Promise<Brand> {
        return await this.api.updateItem(id, data);
    }

    async remove(id: string): Promise<void> {
        return await this.api.remove(id);
    }
}
