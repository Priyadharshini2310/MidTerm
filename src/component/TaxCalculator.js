import React,{useState} from "react"
export default function TaxCalculator(){
    const [baseTariff,setBaseTarrif]=useState();
    const [houseTax,setHouseTax] = useState(0);
    const [drainageTax,setDrainageTax] = useState(0);
    const [maintTax,setMaintTax] = useState(0);
    const [advAmt,setAdvAmt] = useState(0);
    const [custId,setCustId] = useState(0);
    const[datePay,setDatePay]=useState(Date);
    const [lastDate,setLastDate]= useState(Date);
    const[totalTax,setTotalTax]=useState(0);
    ///1 a ans
    const CalculateTax=(event)=>{
        event.preventDefault();
        console.log("Hi");
        let base= Number(baseTariff)
        let house=10/100*base;
        setHouseTax(house)
        let drain=(house+base)*6/100
        setDrainageTax(drain)
        let maint=5/100*base
        setMaintTax(maint)
        let total = base+house+maint+drain
        setTotalTax(total)
    }
    //1b ans
    const checkDiscount=(event)=>{
        event.preventDefault();
        if(totalTax>=100 && totalTax<=4000){
            let discountamt= (totalTax-totalTax*5/100)
            setTotalTax(discountamt)
        }
        else if(totalTax>=4001 && totalTax<=5000){
            let discountamt= (totalTax-totalTax*10/100)
            setTotalTax(discountamt)
        }
        else if(totalTax>=5001 && totalTax<=6000){
            let discountamt= (totalTax-totalTax*12/100)
            setTotalTax(discountamt)
        }
        else if(totalTax>=6001 && totalTax<=7000){
            let discountamt= (totalTax-totalTax*14/100)
            setTotalTax(discountamt)
        }
        else{
            console.log("Not suitable number")
        }
    }
    //1c ans
    const checkFine = (event) => {
        event.preventDefault();
        const date1 = new Date(datePay);
        const date2 = new Date(lastDate);
        // Calculate difference in days
        const diffDays = Math.floor((date1 - date2) / (1000 * 60 * 60 * 24));
        let fine = 0;
        if (diffDays > 0 && diffDays <= 30) {
            fine = totalTax * 0.10;
        } else if (diffDays > 30 && diffDays <= 60) {
            fine = totalTax * 0.15;
        } else if (diffDays > 60) {
            fine = totalTax * 0.25;
        }
        if (fine > 0) {
            setTotalTax(totalTax + fine);
        }
    }
    return(
        <div>
            Tax Calcutlator
            <form onSubmit={CalculateTax}>
                <label>Base Tarrif:</label>
                <input
                type="number"
                value={baseTariff}
                onChange={(e)=>{setBaseTarrif(e.target.value)}}
                />
                <label>Date of Payment:</label>
                <input
                type="date"
                value={datePay}
                onChange={(e)=>{setDatePay(e.target.value)}}
                />
                <label>LastDate</label>
                <input
                type="date"
                value={lastDate}
                onChange={(e)=>{setLastDate(e.target.value)}}
                />
                <button type="submit">Calc Tax</button>
                <button onClick={checkDiscount}>Check Discount</button>
                <button onClick={checkFine}>Check Fine</button>
            </form>
            {houseTax!==0&&<p>House Tax: {houseTax}/-</p>}
            {drainageTax!==0&&<p>Drainage Tax: {drainageTax}/-</p>}
            {maintTax!==0&&<p>Maint Tax: {maintTax}/-</p>}
            {totalTax!==0&&<p>Total Tax: {totalTax}/-</p>}
        </div>
    );
}