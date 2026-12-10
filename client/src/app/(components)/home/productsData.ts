export interface ProductInterface {
    id: number;
    name: string;
    path: string;
    price: number;
    category: string;
    src: string;
    image2: string;
    image3: string;
    image4: string;
    image5: string;
}

export const productsData : ProductInterface[] = [
    {
        id: 1,
        name: 'Elegant Pendant',
        path: 'elegant-pendant',
        price: 55,
        category: 'chrome',
        src: '/images/products/chrome/Elegant Pendant/1.jpg',
        image2: '/images/products/chrome/Elegant Pendant/2.jpg',
        image3: '/images/products/chrome/Elegant Pendant/3.jpg',
        image4: '/images/products/chrome/Elegant Pendant/4.jpg',
        image5: '/images/products/chrome/Elegant Pendant/5.jpg',
    },
    {
        id: 2,
        name: 'Modern Chair',
        path: 'modern-chair',
        price: 55,
        category: 'chrome',
        src: '/images/products/chrome/Modern Chair/1.jpg',
        image2: '/images/products/chrome/Modern Chair/2.jpg',
        image3: '/images/products/chrome/Modern Chair/3.jpg',
        image4: '/images/products/chrome/Modern Chair/4.jpg',
        image5: '/images/products/chrome/Modern Chair/5.jpg',
    },
    {
        id: 3,
        name: 'Variable Product',
        path: 'variable-product',
        price: 65,
        category: 'chrome',
        src: '/images/products/chrome/Variable Product/1.jpg',
        image2: '/images/products/chrome/Variable Product/2.jpg',
        image3: '/images/products/chrome/Variable Product/3.jpg',
        image4: '/images/products/chrome/Variable Product/4.jpg',
        image5: '/images/products/chrome/Variable Product/5.jpg',
    },
    {
        id: 4,
        name: 'Wall Clock',
        path: 'wall-clock',
        price: 125,
        category: 'chrome',
        src: '/images/products/chrome/Wall Clock/1.jpg',
        image2: '/images/products/chrome/Wall Clock/2.jpg',
        image3: '/images/products/chrome/Wall Clock/3.jpg',
        image4: '/images/products/chrome/Wall Clock/4.jpg',
        image5: '/images/products/chrome/Wall Clock/5.jpg',
    },
    {
        id: 5,
        name: 'Flower Vase',
        path: 'flower-vase',
        price: 45,
        category: 'concrete',
        src: '/images/products/concrete/Flower Vase/1.jpg',
        image2: '/images/products/concrete/Flower Vase/2.jpg',
        image3: '/images/products/concrete/Flower Vase/3.jpg',
        image4: '/images/products/concrete/Flower Vase/4.jpg',
        image5: '/images/products/concrete/Flower Vase/5.jpg',
    },
    {
        id: 6,
        name: 'Flowering Cactus',
        path: 'flowering-cactus',
        price: 35,
        category: 'concrete',
        src: '/images/products/concrete/Flowering Cactus/1.jpg',
        image2: '/images/products/concrete/Flowering Cactus/2.jpg',
        image3: '/images/products/concrete/Flowering Cactus/3.jpg',
        image4: '/images/products/concrete/Flowering Cactus/4.jpg',
        image5: '/images/products/concrete/Flowering Cactus/5.jpg',
    },
    {
        id: 7,
        name: 'Pottery Vase',
        path: 'pottery-vase',
        price: 35,
        category: 'concrete',
        src: '/images/products/concrete/Pottery Vase/1.jpg',
        image2: '/images/products/concrete/Flower Vase/2.jpg',
        image3: '/images/products/concrete/Flower Vase/3.jpg',
        image4: '/images/products/concrete/Flower Vase/4.jpg',
        image5: '/images/products/concrete/Flower Vase/5.jpg',
    },
    {
        id: 8,
        name: 'Classic Vase',
        path: 'classic-base',
        price: 76,
        category: 'concrete',
        src: '/images/products/concrete/Classic Vase/1.jpg',
        image2: '/images/products/concrete/Classic Vase/2.jpg',
        image3: '/images/products/concrete/Classic Vase/3.jpg',
        image4: '/images/products/concrete/Classic Vase/4.jpg',
        image5: '/images/products/concrete/Classic Vase/5.jpg',
    }
];