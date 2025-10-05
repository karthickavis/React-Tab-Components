import React,{useState} from 'react'
import TabItem from './TabItem'
import type { TabType } from '../data/tabsData'

interface TabProps{
    tabs:TabType[];
}

const Tabs:React.FC<TabProps> = ({tabs}) => {
    const [activeIndex,setActiveIndex]=useState(0)
  return (
    <div className="max-w-xl mx-auto mt-10">
        <div role="tablist" className="flex border-b border-gray-300">
            {tabs.map((tab,index)=>(
                <TabItem key={index} label={tab.label} isActive={activeIndex===index} onClick={()=>setActiveIndex(index)}/>
            ))}
        </div>
        <div className="p-4 bg-gray-50 rounded-b-lg shadow-sm">
            {tabs[activeIndex].content}
        </div>
    </div>
  )
}

export default Tabs