export default function Header({ info, selectedRange, onRangeChange }) {
  return (
    <header
      className="bg-gray-800 text-white px-6 py-5 shadow-lg fixed w-full flex items-center justify-between"
      style={{ height: '6rem', zIndex: 'var(--z-header)' }}
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold rounded-md mb-1">
          🌍 Global Seismic Activity [ of past {selectedRange} ]
        </h1>
        <p className="text-sm sm:text-base text-gray-300">{info}</p>
      </div>

      <div className="flex items-center gap-3">
        <label htmlFor="range" className="text-sm text-gray-200 mr-2">
          Range:
        </label>
        <select
          id="range"
          value={selectedRange}
          onChange={(e) => onRangeChange && onRangeChange(e.target.value)}
          className="bg-white text-gray-800 rounded-md p-2 text-sm"
          aria-label="Select time range"
        >
          <option value="day">Last Day</option>
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
        </select>
      </div>
    </header>
  );
}
