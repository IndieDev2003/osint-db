import React from 'react'

function page() {
  return (
      <section className='p-4'>
          <div>
              Add new Case
          </div>
          <form>
              <div className='flex flex-col'>
                  <label htmlFor="case-name">Case Name</label>
                  <input type="text" name='case-name' placeholder='Enter Case Name.....' />
              </div>
          </form>
    </section>
  )
}

export default page