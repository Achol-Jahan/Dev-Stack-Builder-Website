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
            
            </div>      

        </div>
    );
};

export default Technologies;