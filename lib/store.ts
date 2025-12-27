import { create } from 'zustand'

export type Material = 'walnut' | 'obsidian' | 'pearl'
export type Finish = 'gold' | 'rose-gold' | 'silver'
export type Package = 'solo' | 'chocolates' | 'flowers'

interface ProductState {
    material: Material
    finish: Finish
    engraving: string
    package: Package
    price: number
    setMaterial: (material: Material) => void
    setFinish: (finish: Finish) => void
    setEngraving: (engraving: string) => void
    setPackage: (pkg: Package) => void
}

const BASE_PRICE = 15000

const MATERIAL_PRICES = {
    walnut: 0,
    obsidian: 5000,
    pearl: 5000,
}

const PACKAGE_PRICES = {
    solo: 0,
    chocolates: 4000,
    flowers: 8000,
}

export const useProductStore = create<ProductState>((set) => ({
    material: 'walnut',
    finish: 'gold',
    engraving: '',
    package: 'solo',
    price: BASE_PRICE,

    setMaterial: (material) => set((state) => ({
        material,
        price: BASE_PRICE + MATERIAL_PRICES[material] + PACKAGE_PRICES[state.package] + (state.engraving ? 3000 : 0)
    })),

    setFinish: (finish) => set((state) => ({ finish })),

    setEngraving: (engraving) => set((state) => ({
        engraving,
        price: BASE_PRICE + MATERIAL_PRICES[state.material] + PACKAGE_PRICES[state.package] + (engraving ? 3000 : 0)
    })),

    setPackage: (pkg) => set((state) => ({
        package: pkg,
        price: BASE_PRICE + MATERIAL_PRICES[state.material] + PACKAGE_PRICES[pkg] + (state.engraving ? 3000 : 0)
    })),
}))
