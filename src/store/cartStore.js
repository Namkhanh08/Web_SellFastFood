import { create } from 'zustand'

const useCartStore = create((set) => ({
    cart: [],

    addToCart: (product) => set((state) => {
        const existing = state.cart.find(item => item.id === product.id);

        if (existing) {
            return {
                cart: state.cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + product.quantity } : item)
            };
        }

        return {
            cart: [...state.cart, product]
        };
    }),

    getTotalQuantity: () => {
        return useCartStore.getState().cart.reduce(
            (total, item) => total + item.quantity,
            0
        );
    }
}));

export default useCartStore;