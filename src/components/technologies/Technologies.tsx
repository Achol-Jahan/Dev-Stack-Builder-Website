import React, { use, useState } from 'react';
import type { Itechnology } from '../../types/technologiesType';
import TechnologyCard from '../TechnologyCard';
import { toast } from 'react-toastify';

interface TechnologiesProps{
    technologiesPromise: Promise<Itechnology[]>
}
const Technologies = ({technologiesPromise}: TechnologiesProps) => {
    console.log(technologiesPromise);
    const technologies = use(technologiesPromise);
    console.log(technologies,"technologies")

    //using state
    const [selectedTechnologies,setSelectedTechnologies] = useState<Itechnology[]>([]);

    const handleStack = (technology: Itechnology) => {
        const alreadyAdded = selectedTechnologies.some(
            (item) => item.id === technology.id
        );

        if(alreadyAdded){
            toast.warning(`${technology.name} is already in your stack!`);
            return;
        }
    setSelectedTechnologies((previous) => [...previous,technology])

    toast.success(`${technology.name} added to your stack!`);

    }

    const handleRemove = (id: string) => {
        const technology = selectedTechnologies.find(
        (item) => item.id === id
     );

        setSelectedTechnologies((previous) =>
        previous.filter((item) => item.id !== id)
    );

  if (technology) {
    toast.info(`${technology.name} removed from your stack!`);
  }
};

    const handleRemoveAll = () => {
        setSelectedTechnologies([]);
        toast.success('All technologies removed from your stack!');
    };

    return (
        <div className='text-[#64748B] container mx-auto'>
            <h3 className='text-[#0F172A] font-extrabold text-[36px] '>Explore the <span className='bg-linear-to-r from-[#EC4899] to-[#8B5CF6] bg-clip-text text-transparent'>Technologies</span></h3>
            <p className='text-[16px] mb-10'>Pick one technology per category to build your ideal stack.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {technologies.map((technology) => (
                    <TechnologyCard
                        key={technology.id}
                        technology={technology}
                        isAdded={selectedTechnologies.some(
                                (item) => item.id === technology.id
                            )}
                        onAdd={handleStack}
                    />
                ))}
            </div>
            <aside className="border border-gray-200 rounded-xl p-5 h-fit">
                    <div className="flex-col justify-between items-center gap-2">
                        <h3 className="text-xl font-bold text-[#0F172A]">
                            Your Stack
                        </h3>
                        <p className="text-sm text-[#64748B] mt-1">
                            {selectedTechnologies.length === 0
                                ?'No technologies selected yet'
                                : `${selectedTechnologies.length} ${selectedTechnologies.length === 1 ? 'technology' : 'technologies'} selected`}
                        </p>
                       
                    </div>

                    <hr className="my-4 border-gray-200" />

                    {selectedTechnologies.length === 0 ? (
                        <div className="text-center py-8 border border-dotted border-gray-200">
                            <p className=" text-[#94A3B8] ">
                                Your stack is empty.
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {selectedTechnologies.map((technology) => (
                                <div
                                    key={technology.id}
                                    className="flex items-center justify-between gap-3 border border-gray-200 rounded-lg p-3"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <img
                                            src={technology.icon}
                                            alt={technology.name}
                                            className="w-9 h-9 object-contain"
                                        />

                                        <div className="min-w-0">
                                            <h4 className="font-semibold text-sm text-[#0F172A] truncate">
                                                {technology.name}
                                            </h4>
                                            <p className="text-xs text-[#64748B]">
                                                {technology.category}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleRemove(technology.id)}
                                        className="text-gray-400 hover:text-red-500 cursor-pointer"
                                        aria-label={`Remove ${technology.name}`}
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}

                            <button
                                onClick={handleRemoveAll}
                                className="w-full mt-2 py-2 rounded-lg border border-[#ED8C85] text-sm font-semibold text-[#D82C20] hover:bg-gray-100 transition cursor-pointer"
                            >
                                Remove All
                            </button>
                        </div>
                    )}
                </aside>
            </div>        

        </div>
    );
};

export default Technologies;