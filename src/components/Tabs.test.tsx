import { screen, render, fireEvent} from '@testing-library/react';
import Tabs from './Tabs';
import { tabsData } from '../data/tabsData';
import { it,expect,describe} from 'vitest';

describe('Tabs Components', () => { 
    it('renders all tab labels',()=>{
        render(<Tabs tabs={tabsData}/>)
        tabsData.map((tab)=>expect(screen.getByText(tab.label)).toBeInTheDocument())
    })

    it('render default active tab content',()=>{
        render(<Tabs tabs={tabsData}/>)
        expect(screen.getByText(tabsData[0].content)).toBeInTheDocument();
    })

    it('change content when clicking the tab',()=>{
        render(<Tabs tabs={tabsData}/>)
        const secondTab=screen.getByText(tabsData[1].label);

        fireEvent.click(secondTab);

        expect(screen.getByText(tabsData[1].content)).toBeInTheDocument();
        expect(screen.queryByText(tabsData[0].content)).toBeNull()
    })
 })