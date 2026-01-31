import React , { useState } from 'react';
import CounterButton from './CounterButton';

function Counter() {
    // sate to store our current count
    const [count, setCount] = useState(0);

    // event handler to reset count
    const handleReset = () => {
        setCount(0);
    };

    // Method 1: Function that accepts different amounts
    const handleChangeBY = (amount) => {
        setCount(prevCount => prevCount+amount);
    };

    // Method 2: Higher-order function approach
    const createChangeHandler = (amount)=>{
        return () => {
            setCount(prevCount => prevCount + amount);
        };
    };


    return (
        <div style={{textAlign: 'center', padding:'20px'}}>
            <h2>Counter With Custom Amounts</h2>
            <div style={{fontSize:'2rem', margin:'20px', color: count<0? 'red':'black'}}>
                Counter: {count}
            </div>

            <div style={{marginBottom:'10px'}}>
               <h3>Quick Changes</h3>
               <CounterButton 
                onButtonClick={()=>handleChangeBY(1)}
                color='lightgreen'>
                    +1
                </CounterButton>

                <CounterButton 
                onButtonClick={()=>handleChangeBY(5)}
                color='green'>
                    +5
                </CounterButton>
                
                <CounterButton 
                onButtonClick={()=>handleChangeBY(10)}
                color='darkgreen'>
                    +10
                </CounterButton>
            </div>

            <div>
                <CounterButton 
                onButtonClick={()=>handleChangeBY(-1)}
                color='orange'>
                    -1
                </CounterButton>

                <CounterButton 
                onButtonClick={()=>handleChangeBY(-5)}
                color='red'>
                    -5
                </CounterButton>

                <CounterButton 
                onButtonClick={()=>handleChangeBY(-10)}
                color='darkred'>
                    -10
                </CounterButton>
            </div>

            <div>
                <CounterButton 
                onButtonClick={handleReset}
                color='gray'>
                    reset
                </CounterButton>

                <CounterButton
                onButtonClick={createChangeHandler(25)}
                color='purple'>
                    +25 (HOF)
                </CounterButton>
            </div>
        </div>
    );
}

export default Counter;
