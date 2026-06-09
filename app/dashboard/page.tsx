import React from 'react'
import CaseCard from './_components/CaseCard'
import { Button } from '@/components/ui/button';

function page() {
  return (
    <div className="p-4">
      <div className='my-2'>
        <Button>Add New Case</Button>
      </div>
      <div className='flex justify-evenly'>
        <CaseCard cardName='Total Cases'/>
        <CaseCard cardName='Under Investigation'/>
        <CaseCard cardName='Completed'/>
      </div>
    </div>
  );
}

export default page