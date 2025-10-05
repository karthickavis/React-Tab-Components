import React from 'react'

interface TabItemProps{
    label:string;
    isActive:boolean;
    onClick:()=>void;
}

const TabItem:React.FC<TabItemProps> = ({label,isActive,onClick}) => {
  return (
    <div>
        <button role='tab' aria-selected={isActive} onClick={onClick} className={`px-4 py-2 focus:outline-none${isActive?'border-b-2 border-blue-500 font-bold text-blue-600':'text-gray-500 hover:text-gray-700'}`}>{label}</button>
    </div>
  )
}

export default TabItem