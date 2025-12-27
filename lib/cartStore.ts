'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Material, Finish, Package } from './store'

export interface CartItem {
    id: string
    material: Material
    finish: Finish
    package: Package
    engraving?: string
    price: number
    quantity: number
}

interface CartState {
    items: CartItem[]
    addItem: (item: Omit<CartItem, 'id'>) => void
    removeItem: (id: string) => void
    clearCart: () => void
    total: () => number
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (item) => set((state) => ({
                items: [...state.items, { ...item, id: Math.random().toString(36).substring(7) }]
            })),
            removeItem: (id) => set((state) => ({
                items: state.items.filter((i) => i.id !== id)
            })),
            clearCart: () => set({ items: [] }),
            total: () => get().items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
        }),
        {
            name: 'momento-cart-storage',
        }
    )
)
