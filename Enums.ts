enum Environment {
    QA = 'qa',
    Staging = 'staging',
    Prod = 'prod'
}
console.log(Environment.QA);
enum Priority{
    Low = 1,
    Medium = 2,
    High = 5
}
console.log(Priority.High);

const SortOption = {
NameAsc: 'az',
NameDesc: 'za',
PriceLowHigh: 'lohi',
PriceHighLow: 'hilo',
} as const ;
console.log(typeof SortOption);
// A: Object structure
type A = typeof SortOption;

// B: Property names
type B = keyof typeof SortOption;

// C: Property value types
type C = (typeof SortOption)[keyof typeof SortOption];

type SortOption = (typeof SortOption)[keyof typeof SortOption];
/*
console.log(SortOption);
Expression	Result
console.log(typeof SortOption)	"""object"""
type A = typeof SortOption	Complete object structure
type B = keyof typeof SortOption	Property names
type C = (typeof SortOption)[keyof typeof SortOption]	Property value types
*/

function sortBy(option: SortOption): void {
console.log(`Sorting by ${option}`)
}
sortBy(SortOption.PriceLowHigh); // ✓
sortBy('za'); 