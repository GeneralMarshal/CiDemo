import React from 'react'
import { Check } from 'lucide-react'

const FlipSection = () => {
  return (
    <div className="w-full p-5 pt-[100px] min-h-screen">
      {/* page 1 */}
      <section className="flex flex-col h-screen w-full rounded-3xl justify-center bg-[#faf5ff] sticky top-0 z-10">
        <p className="text-6xl text-center mt-[90px] mb-10">Leadership Teams</p>
        <div className="flex items-center w-full h-full text-[rgb(75,85,99)]">
          <div className="w-5/11 flex items-center flex-col gap-4 text-sm leading-[20px] font-[400]">
            <div>
              <p className="max-w-[350px] mb-4">
                Gain a panoramic view of organizational health with early warning systems for team performance, engagement, and potential attrition.
              </p>
              <ul className="leading-[30px] text-xs max-w-[350px]">
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#4f46e5]" />
                  Executive dashboard with key performance indicators
                </li>
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#4f46e5]" />
                  Cross-department collaboration insights.
                </li>
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#4f46e5]" />
                  Strategic workforce planning recommendations
                </li>
              </ul>
            </div>
          </div>
          <div className="flex-1">
            <img src="/images/leadershipContainer.png" alt="" />
          </div>
        </div>
      </section>

      {/* page 2 */}
      <section className="flex flex-col h-screen w-full rounded-3xl justify-center bg-[#e0e7ff] sticky top-0 z-20">
        <div className="flex items-center px-20 py-10 w-full h-full text-[rgb(75,85,99)]">
          <div className="w-7/11 h-full flex items-end pb-8 object-contain">
            <img src="/images/engineeringContainer.png" className="w-full" alt="" />
          </div>
          <div className="w-5/11 px-6 flex justify-center items-center h-full flex-col gap-4 text-sm leading-[20px] font-[400]">
            <div>
              <p className="text-6xl mt-[90px] mb-10 text-left">Engineering Teams</p>
              <p className="max-w-[350px] mb-4">
                Gain a panoramic view of organizational health with early warning systems for team performance, engagement, and potential attrition.
              </p>
              <ul className="leading-[30px] text-xs max-w-[350px]">
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#4f46e5]" />
                  Executive dashboard with key performance indicators
                </li>
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#4f46e5]" />
                  Cross-department collaboration insights.
                </li>
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#4f46e5]" />
                  Strategic workforce planning recommendations
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* page 3 */}
      <section className="flex flex-col h-screen w-full rounded-3xl justify-center bg-[#DFF3F6] sticky top-0 z-30">
        <div className="flex items-center px-20 pt-10 w-full h-full text-[rgb(75,85,99)]">
          <div className="w-5/11 flex items-center flex-col gap-4 text-sm leading-[20px] font-[400]">
            <div>
              <p className="text-6xl mt-[90px] mb-10 text-left">
                Remote <br /> and Hybrid Teams
              </p>
              <p className="max-w-[350px] mb-4">
                Gain a panoramic view of organizational health with early warning systems for team performance, engagement, and potential attrition.
              </p>
              <ul className="leading-[30px] text-xs max-w-[350px]">
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#4f46e5]" />
                  Executive dashboard with key performance indicators
                </li>
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#4f46e5]" />
                  Cross-department collaboration insights.
                </li>
                <li className="flex gap-2 items-center">
                  <Check className="w-4 h-4 text-[#4f46e5]" />
                  Strategic workforce planning recommendations
                </li>
              </ul>
            </div>
          </div>
          <div className="w-full h-full flex items-end object-contain">
            <img src="/images/hybridContainer.png" className="w-full max-h-full" alt="" />
          </div>
        </div>
      </section>
    </div>
  )
}

export default FlipSection
