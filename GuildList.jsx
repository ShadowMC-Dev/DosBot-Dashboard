import React from 'react'
export default function GuildList({guilds, onSelect}){
  return (
    <aside className='sidebar'>
      <div className='brand'>DosBot</div>
      <div className='glist'>
        {guilds.map(g=> <div key={g.id} onClick={()=>onSelect(g)} className='guild'>{g.name}</div>)}
      </div>
    </aside>
  )
}
