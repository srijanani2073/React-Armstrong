// Armstrong Number Finder using React
const { useState, useEffect } = React;
const { createRoot } = ReactDOM;

// Main App Component
function ArmstrongNumberApp() {
    const [activeTab, setActiveTab] = useState('check');
    const [checkNumber, setCheckNumber] = useState(153);
    const [rangeStart, setRangeStart] = useState(1);
    const [rangeEnd, setRangeEnd] = useState(1000);
    const [checkResult, setCheckResult] = useState(null);
    const [armstrongNumbers, setArmstrongNumbers] = useState([]);
    const [calculationSteps, setCalculationSteps] = useState([]);

    // Function to check if a number is Armstrong number
    const isArmstrongNumber = (num) => {
        const numStr = num.toString();
        const numDigits = numStr.length;
        let sum = 0;
        const steps = [];
        
        steps.push(`Number: ${num}, Digits: ${numDigits}`);
        
        for (let i = 0; i < numStr.length; i++) {
            const digit = parseInt(numStr[i]);
            const power = Math.pow(digit, numDigits);
            sum += power;
            steps.push(`${digit}^${numDigits} = ${power}`);
        }
        
        steps.push(`Sum: ${sum}`);
        steps.push(`${sum} ${sum === num ? '==' : '!='} ${num}`);
        
        return { isArmstrong: sum === num, steps, sum };
    };

    // Function to find Armstrong numbers in a range
    const findArmstrongInRange = (start, end) => {
        const armstrongs = [];
        for (let i = start; i <= end; i++) {
            const result = isArmstrongNumber(i);
            if (result.isArmstrong) {
                armstrongs.push(i);
            }
        }
        return armstrongs;
    };

    // Handle checking single number
    const handleCheckNumber = () => {
        const num = parseInt(checkNumber);
        if (isNaN(num) || num < 0) {
            setCheckResult({ isArmstrong: false, number: checkNumber, error: 'Please enter a valid positive number' });
            setCalculationSteps([]);
            return;
        }
        
        const result = isArmstrongNumber(num);
        setCheckResult({
            isArmstrong: result.isArmstrong,
            number: num,
            sum: result.sum
        });
        setCalculationSteps(result.steps);
    };

    // Handle finding Armstrong numbers in range
    const handleFindInRange = () => {
        const start = parseInt(rangeStart) || 1;
        const end = parseInt(rangeEnd) || 1000;
        
        if (start > end) {
            setArmstrongNumbers([]);
            return;
        }
        
        if (end - start > 10000) {
            alert('Range too large! Please use a smaller range (max 10000 numbers)');
            return;
        }
        
        const numbers = findArmstrongInRange(start, end);
        setArmstrongNumbers(numbers);
    };

    // Auto-check on component mount
    useEffect(() => {
        handleCheckNumber();
    }, []);

    // Handle input changes
    const handleCheckNumberChange = (e) => {
        setCheckNumber(e.target.value);
    };

    const handleRangeStartChange = (e) => {
        setRangeStart(e.target.value);
    };

    const handleRangeEndChange = (e) => {
        setRangeEnd(e.target.value);
    };

    // Switch tabs
    const switchTab = (tab) => {
        setActiveTab(tab);
        if (tab === 'find') {
            handleFindInRange();
        }
    };

    return React.createElement('div', { className: 'container' },
        // Title
        React.createElement('h1', { className: 'title' }, 'Armstrong Number Finder'),
        // Tabs
        React.createElement('div', { className: 'tabs' },
            React.createElement('button', {
                className: `tab ${activeTab === 'check' ? 'active' : ''}`,
                onClick: () => switchTab('check')
            }, 'Check Number')
        ),

        // Check Number Tab
        activeTab === 'check' && React.createElement('div', null,
            React.createElement('div', { className: 'input-section' },
                React.createElement('div', { className: 'input-group' },
                    React.createElement('label', { htmlFor: 'checkNum' }, 'Number to Check:'),
                    React.createElement('input', {
                        type: 'number',
                        id: 'checkNum',
                        value: checkNumber,
                        onChange: handleCheckNumberChange,
                        min: 0
                    }),
                    React.createElement('button', {
                        className: 'button',
                        onClick: handleCheckNumber
                    }, 'Check Armstrong')
                )
            ),

            // Check Result
            checkResult && React.createElement('div', { className: 'result-section' },
                React.createElement('div', {
                    className: `check-result ${checkResult.isArmstrong ? 'armstrong' : 'not-armstrong'}`
                }, checkResult.error ? checkResult.error : 
                    checkResult.isArmstrong 
                        ? `${checkResult.number} is an Armstrong Number! ✓`
                        : `${checkResult.number} is NOT an Armstrong Number (Sum: ${checkResult.sum}) ✗`
                ),

                // Calculation Steps
                calculationSteps.length > 0 && React.createElement('div', { className: 'calculation-steps' },
                    React.createElement('h4', null, 'Calculation Steps:'),
                    ...calculationSteps.map((step, index) => 
                        React.createElement('p', { key: index }, step)
                    )
                )
            )
        ),

        // Find in Range Tab
        activeTab === 'find' && React.createElement('div', null,
            React.createElement('div', { className: 'input-section' },
                React.createElement('div', { className: 'input-group' },
                    React.createElement('label', { htmlFor: 'rangeStart' }, 'Start:'),
                    React.createElement('input', {
                        type: 'number',
                        id: 'rangeStart',
                        value: rangeStart,
                        onChange: handleRangeStartChange,
                        min: 0
                    }),
                    React.createElement('label', { htmlFor: 'rangeEnd' }, 'End:'),
                    React.createElement('input', {
                        type: 'number',
                        id: 'rangeEnd',
                        value: rangeEnd,
                        onChange: handleRangeEndChange,
                        min: 0
                    }),
                    React.createElement('button', {
                        className: 'button',
                        onClick: handleFindInRange
                    }, 'Find Armstrong Numbers')
                )
            ),

            // Armstrong Numbers Display
            React.createElement('div', { className: 'result-section' },
                React.createElement('h3', null, 
                    armstrongNumbers.length > 0 
                        ? `Armstrong Numbers Found (${armstrongNumbers.length} total):`
                        : 'Armstrong Numbers:'
                ),
                React.createElement('div', { className: 'armstrong-list' },
                    armstrongNumbers.length === 0 
                        ? React.createElement('div', { className: 'no-results' }, 
                            'No Armstrong numbers found in the specified range')
                        : armstrongNumbers.map((num, index) => 
                            React.createElement('div', {
                                key: index,
                                className: 'armstrong-item',
                                onClick: () => {
                                    setCheckNumber(num);
                                    setActiveTab('check');
                                    setTimeout(() => handleCheckNumber(), 100);
                                },
                                style: { cursor: 'pointer' },
                                title: `Click to check ${num}`
                            }, num)
                        )
                )
            )
        )
    );
}

// Render the app
document.addEventListener('DOMContentLoaded', function() {
    const root = createRoot(document.getElementById('root'));
    root.render(React.createElement(ArmstrongNumberApp));
});