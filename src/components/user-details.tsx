
import { usePeriodStore } from "../store/period.store";
import type { Period } from "../types/data";

export const UserDetails = () => {

  const periodStore = usePeriodStore();

  const handleClick = (newPeriod: Period) => {    
    periodStore.setPeriod(newPeriod);
  }

  const periods: Period[] = ['daily', 'weekly', 'monthly'];

  return (
    <div className=" bg-Navy-900 rounded-[15px]">
      <div className="bg-Purple-600 rounded-[15px] flex items-center gap-4 p-8 xl:flex-col xl:items-start xl:h-[354px] xl:w-[255px] xl:gap-10">
        <img
          src="/images/image-jeremy.png"
          alt="image"
          className="size-16 border-2 border-white rounded-full "
        />
        <div>
          <p className=" text-Navy-200">Report for</p>
          <h2 className=" font-extralight text-xl xl:text-[40px]">Jeremy Robson</h2>
        </div>
      </div>

      <ul className="flex justify-around py-6 text-lg transition-all xl:flex-col xl:p-6">
        {
          periods.map( (period: Period) => {
            const name = period.charAt(0).toUpperCase() + period.slice(1);
            const isActive = period === periodStore.period;

            return (
              <li
                onClick={() => handleClick(period)}
                className={`${
                  isActive
                    ? "text-white text-shadow-[0_0_4px_hsl(15,100%,70%)]"
                    : "text-Navy-200"
                }  hover:text-white cursor-pointer`}
              >
                {name}
              </li>
            );
          }) 
        }       
        
      </ul>
    </div>
  );
}
