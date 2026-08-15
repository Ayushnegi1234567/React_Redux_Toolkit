import { useSelector, useDispatch } from "react-redux";
import './App.css'
import { increment, decrement,reset,incrementByAmount } from '../src/redux/features/counter/counterSlice'

function App() {
  const counterValue = useSelector(state => state.counter.value)
  const dispatch = useDispatch(); 
  function handleIncrement() {
    dispatch(increment());
    
  }

  function handleDecrement() {
    dispatch(decrement());
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl ring-1 ring-slate-200 p-6 sm:p-8">
        <div className="text-center mb-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-500">Counter</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-800">Redux Toolkit Demo</h1>
        </div>

        <div className="mb-6 rounded-xl bg-slate-50 p-5 text-center ring-1 ring-slate-200">
          <p className="text-sm font-medium text-slate-500">Current value</p>
          <p className="mt-2 text-5xl font-extrabold text-slate-900">{counterValue}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleIncrement}
            className="rounded-xl bg-indigo-600 px-4 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Increment +
          </button>

          <button
            onClick={handleDecrement}
            className="rounded-xl bg-slate-200 px-4 py-3 text-base font-semibold text-slate-800 shadow-sm transition hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
          >
            Decrement -
          </button>

          <button
            onClick={() => dispatch(incrementByAmount(5))}
            className="col-span-2 rounded-xl bg-emerald-500 px-4 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            Increment by 5
          </button>

          <button
            onClick={() => dispatch(reset())}
            className="col-span-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
