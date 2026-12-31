// Create a reversible sequence of compare/write operations without modifying the caller's array.
export function traceSort(input, algorithm) {
  if (!Array.isArray(input) || input.some(x=>!Number.isFinite(x))) throw Error('Input must contain finite numbers.');
  const a=[...input],steps=[];
  function compare(x,y,i=-1,j=-1) { steps.push({type:'compare',indices:[i,j].filter(k=>k>=0)}); return x-y; }
  function write(i,value) { steps.push({type:'write',index:i,value,previous:a[i],indices:[i]});a[i]=value; }
  function swap(i,j) { if(i===j)return;const x=a[i];write(i,a[j]);write(j,x); }
  function bubble(){for(let end=a.length-1;end>0;end--){let changed=false;for(let i=0;i<end;i++){if(compare(a[i],a[i+1],i,i+1)>0){swap(i,i+1);changed=true;}}if(!changed)break;}}
  function selection(){for(let i=0;i<a.length-1;i++){let min=i;for(let j=i+1;j<a.length;j++)if(compare(a[j],a[min],j,min)<0)min=j;swap(i,min);}}
  function insertion(){for(let i=1;i<a.length;i++){const x=a[i];let j=i-1;while(j>=0&&compare(a[j],x,j,i)>0){write(j+1,a[j]);j--;}if(j+1!==i)write(j+1,x);}}
  function merge(lo,hi){if(hi-lo<2)return;const mid=Math.floor((lo+hi)/2);merge(lo,mid);merge(mid,hi);const left=a.slice(lo,mid),right=a.slice(mid,hi);let i=0,j=0,k=lo;while(i<left.length&&j<right.length){if(compare(left[i],right[j],lo+i,mid+j)<=0)write(k++,left[i++]);else write(k++,right[j++]);}while(i<left.length)write(k++,left[i++]);while(j<right.length)write(k++,right[j++]);}
  function quick(lo,hi){if(lo>=hi)return;const pivot=a[hi];let p=lo;for(let j=lo;j<hi;j++)if(compare(a[j],pivot,j,hi)<=0)swap(p++,j);swap(p,hi);quick(lo,p-1);quick(p+1,hi);}
  const runners={bubble,selection,insertion,merge:()=>merge(0,a.length),quick:()=>quick(0,a.length-1)};
  if(!Object.hasOwn(runners,algorithm))throw Error('Unknown sorting algorithm.');
  runners[algorithm]();return {steps,result:a};
}
export const details = {
  bubble:{name:'Bubble sort',complexity:'O(n²)',best:'Best: O(n) with early exit',summary:'Repeatedly swap adjacent out-of-order values.',description:'Walk through the array, swapping neighboring values if they are out of order. After each pass the largest remaining value reaches its final position. Stop early when no swaps occur.',code:'for each pass:\n  for each adjacent pair:\n    if left > right:\n      swap(left, right)\n  if no swaps: stop'},
  selection:{name:'Selection sort',complexity:'O(n²)',best:'Best: O(n²)',summary:'Select the smallest remaining value and move it into place.',description:'Find the minimum value in the unsorted region, then move it to the next position in the sorted region. It uses relatively few swaps, but still performs quadratic comparisons.',code:'for i from 0 to n-2:\n  min = i\n  scan remaining values\n  swap(a[i], a[min])'},
  insertion:{name:'Insertion sort',complexity:'O(n²)',best:'Best: O(n)',summary:'Insert each new value into the already-sorted prefix.',description:'Treat the prefix as sorted. Shift larger values right until the correct position for the next value becomes available. This is useful for small or nearly sorted inputs.',code:'for i from 1 to n-1:\n  key = a[i]\n  shift earlier larger values right\n  insert key'},
  merge:{name:'Merge sort',complexity:'O(n log n)',best:'Best: O(n log n)',summary:'Divide the array into halves, sort, then merge.',description:'Repeatedly split the list into two halves. Merge the sorted halves by comparing their first unmerged values. This implementation uses temporary arrays, and comparison highlights refer to the merge source positions.',code:'mergeSort(lo, hi):\n  if fewer than 2 elements: return\n  sort left half\n  sort right half\n  merge sorted halves'},
  quick:{name:'Quick sort',complexity:'O(n log n)',best:'Worst: O(n²)',summary:'Partition around a pivot, then recurse.',description:'Choose the final value as a pivot. Move smaller or equal values to its left, place the pivot, and recursively sort both partitions. Unbalanced partitions can lead to quadratic worst-case time.',code:'quickSort(lo, hi):\n  if lo >= hi: return\n  p = partition around pivot\n  quickSort(lo, p-1)\n  quickSort(p+1, hi)'}
};
