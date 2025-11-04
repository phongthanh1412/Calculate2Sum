import { useState } from 'react'

export default function Calculator() {
	const [number1, setNumber1] = useState('')
	const [number2, setNumber2] = useState('')
	const [result, setResult] = useState(null)
	const [error, setError] = useState('')

	const handleCalculate = () => {
		setError('')
		setResult(null)

		const a = number1.trim()
		const b = number2.trim()

		if (a === '' || b === '') {
			setError('Please enter both numbers.')
			return
		}

		const na = Number(a)
		const nb = Number(b)

		if (!Number.isFinite(na) || !Number.isFinite(nb)) {
			setError('Please enter valid numeric values.')
			return
		}

		setResult(na + nb)
	}

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') handleCalculate()
	}

	return (
		<div className="app-root">
			<h1 className="led-title">Calculator</h1>
			<div className="card-wrapper">
				<div className="card">
					<h2 className="title">Sum Calculator</h2>
					<hr className="divider" />

					<label className="label">Number 1:</label>
					<input
						className="input"
						type="text"
						placeholder="Enter first number"
						value={number1}
						onChange={(e) => setNumber1(e.target.value)}
						onKeyDown={handleKeyDown}
						aria-label="First number"
					/>

					<label className="label">Number 2:</label>
					<input
						className="input"
						type="text"
						placeholder="Enter second number"
						value={number2}
						onChange={(e) => setNumber2(e.target.value)}
						onKeyDown={handleKeyDown}
						aria-label="Second number"
					/>

					<button className="btn" onClick={handleCalculate} aria-label="Calculate Sum">
						CALCULATE SUM
					</button>

					{error && <div className="error" role="alert">{error}</div>}

					{result !== null && (
						<div className="result" aria-live="polite">
							Result: <strong>{result}</strong>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}
