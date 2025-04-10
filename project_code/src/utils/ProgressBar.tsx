interface ProgressBarProps {
    progress: number;
    color: string;
  }
  
  export default function ProgressBar({ progress, color }: ProgressBarProps) {
    return (
      <div className="flex justify-center">
        
        <p className="text-white ml-3 font-bold">{progress.toFixed(2)}%</p>

        <div className="w-3/5 h-7 bg-gray-800 rounded">
          <div
            className={`h-full ${color} transition-all duration-500 rounded`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <p className="text-white ml-3 font-bold">{progress.toFixed(2)}%</p>

      </div>
    );
  }
  