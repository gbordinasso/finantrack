import {
    Utensils,
    Car,
    House,
    HeartPulse,
    Gamepad2,
    GraduationCap,
    Ellipsis,
    Banknote,
    Laptop,
    TrendingUp,
    PawPrint,
    Tag,
} from 'lucide-react'

const icones = {
    utensils: Utensils,
    car: Car,
    house: House,
    'heart-pulse': HeartPulse,
    'gamepad-2': Gamepad2,
    'graduation-cap': GraduationCap,
    ellipsis: Ellipsis,
    banknote: Banknote,
    laptop: Laptop,
    'paw-print': PawPrint,
    'trending-up': TrendingUp,
}

function IconeCategoria({ nome, size = 14 }) {
    const Icone = icones[nome] || Tag

    return <Icone size={size} />
}

export default IconeCategoria;