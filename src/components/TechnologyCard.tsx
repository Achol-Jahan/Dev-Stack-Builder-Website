import type { Itechnology } from "../types/technologiesType";

interface TechnologyCardProps {
    technology: Itechnology;
    isAdded: boolean;
    onAdd : (technology : Itechnology) => void;
}

const TechnologyCard = ({
    technology,
    isAdded,
    onAdd
} : TechnologyCardProps) => {
    return (
        <div className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-lg transition">
            <div className="flex justify-between items-center" >
                <img className="w-12 h-12 object-contain" src={technology.icon} alt={technology.name}/>
                <span className="bg-pink-100 text-pink-600 text-xs font-semibold px-3 py-1 rounded-full">{technology.badge}</span>
            </div>
            <div>
                <h4 className="text-xl font-bold text-[#0F172A] mt-4">{technology.name}</h4>
                <p className="text-sm text-[#64748B] mt-2">{technology.description}</p>
                <hr className="my-4 border-gray-200" />
            </div>
            <div className="flex justify-between items-center">
                <span className="bg-[#F1F5F9] text-[#475569] text-xs px-3 py-1 rounded-lg">{technology.category}</span>
                <span className="text-xs text-[#64748B] ">{technology.difficulty}</span>
                <span className="text-sm font-semibold text-[#0F172A]">
                    <i className="fa-solid fa-star text-amber-400"></i>{' '}{technology.rating}</span>
            </div>
            <div>
                <button onClick={()=>onAdd(technology)} 
                disabled={isAdded}
                className={`w-full mt-5 py-2.5 rounded-lg bg-[#0A0F1D] text-white font-semibold hover:bg-[#334155] transition-colors duration-200 cursor-pointer ${
                        isAdded
                            ? 'bg-green-600 cursor-not-allowed'
                            : 'bg-[#0A0F1D] hover:bg-[#334155] cursor-pointer'
                    }`}
            >
                {isAdded ? 'Added to Stack' : 'Add to Stack'}</button>
            </div>
        </div>
    )
}

export default TechnologyCard;