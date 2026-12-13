import './App.css'
import Nav from './components/Nav'
import Banner from './components/Banner'
import Footer from './components/Footer'
import Technologies from './components/technologies/Technologies'
import { Suspense } from 'react'
import type { Itechnology } from './types/technologiesType'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const technologiesFetch = async ():Promise<Itechnology[]> => {
  const res = await fetch('/data.json');
  const data = await res.json();
  return data;
}
const technologiesPromise = technologiesFetch();

function App() {
  return (
    <>
      <Nav/>
      <Banner/>
      <Suspense fallback = { <div className="flex flex-col items-center justify-center py-20">
      <span className="loading loading-spinner loading-lg text-primary"></span>
      <p className="text-[#64748B] mt-4">
        Loading technologies...
      </p>
    </div> }>
        <Technologies technologiesPromise = {technologiesPromise}/>
      </Suspense>
      <Footer/>
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  )
}

export default App
