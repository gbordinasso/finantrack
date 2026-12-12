import {
    Utensils,
    Car,
    House,
    HeartPulse,
    Gamepad2,
    Plane,
    ShoppingBag,
    GraduationCap,
    Receipt,
    Repeat,
    Landmark,
    PawPrint,
    LifeBuoy,
    Ellipsis,
    Banknote,
    Laptop,
    TrendingUp,
    Tag,
} from 'lucide-react'

const icones = {
    utensils: Utensils,
    car: Car,
    house: House,
    'heart-pulse': HeartPulse,
    'gamepad-2': Gamepad2,
    plane: Plane,
    'shopping-bag': ShoppingBag,
    'graduation-cap': GraduationCap,
    receipt: Receipt,
    repeat: Repeat,
    landmark: Landmark,
    'paw-print': PawPrint,
    'life-buoy': LifeBuoy,
    ellipsis: Ellipsis,
    banknote: Banknote,
    laptop: Laptop,
    'trending-up': TrendingUp,
    tag: Tag,
}

function IconeCategoria({ nome, size = 14 }) {
    const Icone = icones[nome] || Tag

    return <Icone size={size} />
}

export default IconeCategoria;