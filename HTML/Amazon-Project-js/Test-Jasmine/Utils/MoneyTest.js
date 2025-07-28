import { FormatCurency } from "../../Script/Utils/Money.js";
describe('Test Suite:Formatcurrency',()=>{
    it('Converts Cnets Into Dollar',()=>{
        expect(FormatCurency(2095)).toEqual('20.95');
    })
    it('Works With Zero',()=>{
        expect(FormatCurency(0)).toEqual('0.00')
    })
    it('Round Upto THE nearest cent',()=>{
        expect(FormatCurency(2000.5)).toEqual('20.01')
    })
}); 