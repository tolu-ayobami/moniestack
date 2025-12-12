
import Image from 'next/image';
import { props } from '@/utils/loandata';

export default function LoanList({ bg, border, icon, text1, text2 }: props) {
  return (
    <div
      style={{ backgroundColor: bg, borderColor: border || bg }}
      className="flex flex-col gap-8 p-5 rounded-xl border"
    >
      <Image src={icon} alt="ico" width={30} height={30} />
      <div>
        <h1 className="font-poppins font-semibold text-[16px]">{text1}</h1>
        <p className="font-poppins text-[12px] text-[#1B1F26B8]">{text2}</p>
      </div>
    </div>
  );
}
