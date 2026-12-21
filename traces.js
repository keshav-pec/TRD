window.TRD_TRACES = String.raw`@1|Differential testing|A toy incorrect maximum uses zero as its starting value. Watch the first counterexample stop the test.
Generate case 1§The random generator creates a small vector containing positives and negatives.§Input=2,-3,5;Candidate=5;Brute=5
Compare case 1§Both implementations return 5. Continue to another test vector.§Input=2,-3,5;Candidate=+5;Brute=+5
Generate case 2§The next vector contains only negative values.§Input=-8,-3,-6;Candidate=*0;Brute=*-3
Counterexample§The candidate never replaces its starting zero. The true maximum is -3; print the vector to stderr and stop.§Input=! -8,! -3,! -6;Candidate=!0;Brute=+-3
@2|First true binary search|Find the first x in [0,8] such that x≥5. A false midpoint excludes everything to its left.
Initial interval§The upper endpoint is a known true value, and feasibility changes only once.§x=0,1,2,3,4,5,6,7,8;ok(x)=F,F,F,F,F,T,T,T,T;lo / hi=*0,*8
Midpoint 4§m=floor((0+8)/2)=4 is false. Every x≤4 is false, so set lo=5.§x=0,1,2,3,!4,5,6,7,8;lo / hi=*5,*8
Midpoint 6§m=6 is true. Keep it in the search interval by setting hi=6.§x=0,1,2,3,4,5,+6,7,8;lo / hi=*5,*6
Midpoint 5§m=5 is true, so hi=5. Both boundaries meet, making 5 the first true value.§x=0,1,2,3,4,+5,6,7,8;answer=+5
@3|Sliding maximum|Window length k=3. The deque contains indices whose values are decreasing from front to back.
Read 2§Index 0 is the first candidate. There is no full window yet.§Array=*2,1,5,3,4;Deque values=2;Output=—
Read 1§The newer value is smaller, so retain both candidates.§Array=2,*1,5,3,4;Deque values=2,1;Output=—
Read 5§Pop 1 and 2 because 5 dominates both. The first complete window has maximum 5.§Array=2,1,*5,3,4;Deque values=+5;Output=+5
Read 3§Keep 5 at front and append 3. The second window still has maximum 5.§Array=2,1,5,*3,4;Deque values=+5,3;Output=5,+5
Read 4§Remove 3 from the back. Keep 5, append 4, and report 5 for the third window.§Array=2,1,5,3,*4;Deque values=+5,4;Output=5,5,+5
@4|Binary exponentiation|Compute 3^13 mod 17. Each round consumes one bit and squares the base modulo 17.
Initialize§r=1, a=3, e=13 (binary 1101).§Exponent=13;Power=*3;Result=1
Consume bit 0 (1)§Multiply r by 3: r=3. Square a to 9, shift e to 6.§Exponent=6;Power=9;Result=*3
Consume bit 1 (0)§Skip multiplication; square 9 modulo 17 to 13. Shift e to 3.§Exponent=3;Power=*13;Result=3
Consume bit 2 (1)§r=3×13 mod17=5. Square 13 to 16 mod17; e=1.§Exponent=1;Power=16;Result=*5
Consume bit 3 (1)§r=5×16 mod17=12. The exponent becomes zero; result is final.§Exponent=0;Power=1;Result=+12
@5|Linear sieve|Store the smallest prime factor for each number up to 10; an unset entry is denoted by a dot.
Start§No primes or smallest factors have been recorded.§i=2,3,4,5,6,7,8,9,10;spf=·,·,·,·,·,·,·,·,·;Primes=—
Process 2§s[2] is unset, so 2 is prime. Generate 2×2=4.§i=*2,3,4,5,6,7,8,9,10;spf=+2,·,*2,·,·,·,·,·,·;Primes=2
Process 3§Discover prime 3 and generate 3×2=6, 3×3=9.§i=2,*3,4,5,6,7,8,9,10;spf=2,+3,2,·,*2,·,·,*3,·;Primes=2,3
Process 4 and 5§s[4]=2 already. Generate 8 using 2; discover 5 and generate 10 with 2.§i=2,3,4,*5,6,7,8,9,10;spf=2,3,2,+5,2,·,*2,3,*2;Primes=2,3,5
Finish§7 is a newly discovered prime. All other entries already contain their smallest factors.§i=2,3,4,5,6,*7,8,9,10;spf=2,3,2,5,2,+7,2,3,2;Primes=2,3,5,7
@6|Fibonacci as a matrix transition|The vector [F(n+1), F(n)] advances via [[1,1],[1,0]].
Start with state 0§F(1)=1 and F(0)=0.§State=1,0;Transformation=1 1,1 0
Multiply once§The new first entry is 1+0=1, the second is old first=1.§State=+1,+1;Interpretation=F(2),F(1)
Multiply twice§The new state is [2,1]. Squaring the matrix computes two steps at once.§State=+2,+1;A²=2 1,1 1
Multiply three times§One additional application gives state [3,2].§State=+3,+2;Interpretation=F(4),F(3)
Jump to exponent 5§Use A²×A²×A to get [8,5]. Binary powering performs logarithmically many matrix products.§State=8,+5;Interpretation=F(6),F(5)
@7|DSU union by size|Watch representatives and component sizes change after merges on five vertices.
Singletons§Every vertex points to itself and each component has size one.§Vertex=0,1,2,3,4;Parent=0,1,2,3,4;Root size=1,1,1,1,1
unite(0,1)§Attach root 1 beneath root 0 and grow component size to two.§Vertex=*0,*1,2,3,4;Parent=0,*0,2,3,4;Root size=+2,–,1,1,1
unite(2,3)§Create another size-two component rooted at 2.§Vertex=0,1,*2,*3,4;Parent=0,0,2,*2,4;Root size=2,–,+2,–,1
unite(0,2)§Attach the second root under 0, keeping its size information at the representative.§Vertex=*0,1,*2,3,4;Parent=0,0,*0,2,4;Root size=+4,–,–,–,1
find(3)§Follow 3→2→0, then path compression rewrites parent[3]=0.§Vertex=0,1,2,*3,4;Parent=0,0,0,+0,4;Root size=4,–,–,–,1
@8|Fenwick prefix decomposition|Find pref(7) over [3,1,4,1,5,9,2,6] using internal one-based blocks.
Start at internal index 7§The endpoint r=7 represents the first seven elements.§Array=3,1,4,1,5,9,*2,6;Internal i=*7;Sum=0
Consume lowbit(7)=1§t[7] covers index 6 only, contributing 2. Subtract lowbit to reach 6.§Array=3,1,4,1,5,9,+2,6;Internal i=*6;Sum=2
Consume lowbit(6)=2§t[6] covers public indices 4 and 5; add 5+9=14. Move to 4.§Array=3,1,4,1,*5,*9,+2,6;Internal i=*4;Sum=16
Consume lowbit(4)=4§Add t[4]=3+1+4+1=9 and reach zero. The disjoint blocks cover [0,7).§Array=+3,+1,+4,+1,+5,+9,+2,6;Internal i=0;Sum=+25
@9|Iterative segment tree query|Sum [1,7) on eight elements. Query endpoints are translated to leaf locations 9 and 15.
Leaf level§Use L=R=0 and l=9,r=15. The odd endpoints expose two edge segments.§Array=1,*2,3,4,5,6,*7,8;L / R=0,0;Tree endpoints=9,15
Consume edges§Add t[9]=2 to L, prepend t[14]=7 to R. After moving to parents l=5,r=7.§Array=1,+2,3,4,5,6,+7,8;L / R=2,7;Tree endpoints=5,7
Consume larger blocks§L consumes [2,4) with sum 7; R consumes [4,6) with sum 11. Move to parent endpoints 3,3.§Array=1,+2,*3,*4,*5,*6,+7,8;L / R=9,18;Tree endpoints=3,3
Merge accumulators§The range is fully covered. Return L+R=27, keeping accumulated order.§Array=1,+2,+3,+4,+5,+6,+7,8;Total=+27
@10|Lazy addition and push|Start [1,2,3,4], add +5 to [0,4), then query [2,4).
Build root§Root sum 10; child sums 3 and 7; no pending additions.§Node=0…4,0…2,2…4;Sum=10,3,7;Lazy=0,0,0
Full-cover update§Root segment length is 4, so add 20 to its sum. Record lazy +5 without visiting children.§Node=*0…4,0…2,2…4;Sum=*30,3,7;Lazy=*5,0,0
Partial query requires push§Propagate +5 to each child; each covers two values, so increase each sum by 10. Clear the root tag.§Node=0…4,*0…2,*2…4;Sum=30,*13,*17;Lazy=0,5,5
Return right sum§The queried right child is fully covered and its own sum already includes the deferred updates.§Node=0…4,0…2,+2…4;Sum=30,13,+17;Answer=+17
@11|Breadth-first search|Undirected graph with edges 0–1, 0–2, 1–3, 2–4. Each step visits one queue head.
GRAPH§0,50,50;1,25,20;2,25,80;3,80,20;4,80,80§0,1;0,2;1,3;2,4
Source 0§Set d[0]=0 and enqueue 0.§Distance=0,–,–,–,–;Queue=*0§0§
Expand 0§Discover neighbors 1 and 2 at distance one and enqueue them.§Distance=+0,*1,*1,–,–;Queue=1,2§1,2§0,1
Expand 1§Vertex 3 is first reached at distance two; queue now contains 2,3.§Distance=0,1,1,*2,–;Queue=2,3§3§2
Expand 2§Vertex 4 is also reached at distance two.§Distance=0,1,1,2,*2;Queue=3,4§4§3
Finish§Processing 3 and 4 discovers nothing new. Every distance is shortest.§Distance=+0,+1,+1,+2,+2;Queue=empty§0,1,2,3,4§
@12|Dijkstra relaxation|Directed graph: 0→1=5, 0→2=1, 2→1=1, 1→3=2. Watch tentative distances improve.
GRAPH§0,12,50;1,53,22;2,53,78;3,88,50§0,1,5,d;0,2,1,d;2,1,1,d;1,3,2,d
Start§Source 0 has distance zero, other distances INF.§Distance=0,∞,∞,∞;Heap=(0·0)§0§
Pop 0§Relax its two edges to distances 5 and 1.§Distance=0,*5,*1,∞;Heap=(1·2),(5·1)§1,2§0,1
Pop 2§The route 0→2→1 costs 2, improving 1's tentative value.§Distance=0,*2,+1,∞;Heap=(2·1),(5·1)§1§2
Pop 1 at distance 2§Relax 1→3 with cost 2 to get distance 4.§Distance=0,+2,1,*4;Heap=(4·3),(5·1)§3§3
Finish§Pop 3, then skip the stale distance 5 for node 1. The optimum 0→2→1→3 costs 4.§Distance=+0,+2,+1,+4;Heap=empty§0,1,2,3§1,2,3
@13|Kosaraju in two passes|Graph: a cycle 0↔1, edge 1→2, and a cycle 2↔3. Two SCCs become one directed edge in the condensation DAG.
GRAPH§0,18,25;1,18,75;2,80,75;3,80,25§0,1,↔;1,2,→,d;2,3,↔
First traversal§Start from 0, follow 1→2 and through 3. DFS finishing order is 3,2,1,0 for this visit order.§DFS finish=3,2,1,0§0,1,2,3§0,1,2
Reverse order§Process 0,1,2,3 in the reversed graph. Reversing turns 1→2 into 2→1.§Process order=0,1,2,3§0§
Label first SCC§From 0, reversed traversal reaches 1, but cannot cross to 2. Assign both ID 0.§ID=+0,+0,–,–§0,1§0
Label second SCC§From 2, assign ID 1 to 2 and 3; previously assigned 1 is ignored.§ID=0,0,+1,+1§2,3§2
Condensation§The original link 1→2 is an edge from component 0 to component 1.§Component DAG=+0 → 1§1,2§1
@14|Bridge via lowlink|Graph has triangle 0–1–2–0 and single connection 1–3. DFS starts at 0.
GRAPH§0,18,50;1,50,20;2,50,80;3,88,20§0,1;1,2;2,0;1,3
Enter 0 and 1§Assign tin 0,1; each low initially equals tin.§tin=0,1,–,–;low=0,1,–,–§0,1§0
Visit 2§Set tin[2]=2. Edge 2–0 returns to an earlier ancestor, so low[2]=0.§tin=0,1,2,–;low=0,1,*0,–§2§2
Return to 1§Propagate low[2]=0 to low[1]. Edge 1–2 cannot be a bridge.§tin=0,1,2,–;low=0,*0,0,–§1,2§1
Visit and return from 3§tin[3]=low[3]=3; there is no alternate route. 3>tin[1]=1 identifies bridge 1–3.§tin=0,1,2,3;low=0,0,0,*3;Bridge=+1–3§1,3§3
@15|Lowest common ancestor|Root tree at 0; find LCA(4,5). Nodes 4 and 5 sit in separate branches under 1.
GRAPH§0,50,9;1,30,35;2,78,35;3,12,65;4,45,65;5,12,92§0,1;0,2;1,3;1,4;3,5
Preprocessing§Each node has its root depth. Binary lifting keeps parent pointers for powers of two.§Depth=0,1,1,2,2,3;Query=4,5§4,5§
Check ancestor relation§4 is not ancestor of 5 and 5 is not ancestor of 4, so binary lifting begins.§u=4;v=5;LCA=unknown§4,5§
Inspect ancestors of 4§Jump candidate 0 is ancestor of 5, so it cannot be taken. Candidate 1 is also ancestor of 5.§Candidates=0,1;Current u=*4§0,1§0,3
Return parent§Node 4 is immediately below the shared ancestor. Return up[0][4]=1.§Answer=+1;Path=4,1,3,5§1§3,2,4
@16|Reroot distance sums|Tree edges 0–1,1–2,1–3. First compute d[0], then transfer it to every child.
GRAPH§0,12,50;1,46,50;2,85,18;3,85,82§0,1;1,2;1,3
Bottom-up leaves§2 and 3 have subtree size one and local distance sum zero.§Size=1,1,1,1;Local sum=0,0,0,0§2,3§
Aggregate into 1§Each leaf is one step away, so sz[1]=3 and local distance sum d[1]=2.§Size=1,*3,1,1;Local sum=0,*2,0,0§1§1,2
Aggregate into 0§Root has size 4. Its distance sum is 2+3=5.§Size=+4,3,1,1;Local sum=+5,2,0,0§0§0
Move root to 1§d[1]=d[0]+4-2×3=3. The three vertices in its subtree become closer.§All-root sum=5,+3,–,–§1§0
Move to leaves§Each leaf has size one, so d[2]=d[3]=3+4-2=5.§All-root sum=+5,+3,+5,+5§2,3§1,2
@17|Heavy-light path decomposition|Tree 0–1,0–2,1–3,1–4,3–5. Heavy links 0–1–3–5; path from 5 to 2 spans two chains.
GRAPH§0,50,8;1,30,32;2,78,32;3,16,58;4,48,58;5,16,88§0,1;0,2;1,3;1,4;3,5
Compute sizes§Pick the largest child at each parent as heavy. The main chain is 0,1,3,5.§Size=6,4,1,2,1,1;Main chain=0,1,3,5§0,1,3,5§0,2,4
Heavy-first positions§Heavy-first DFS gives positions 0,1,2,3,4,5 to vertices 0,1,3,5,4,2 respectively.§Flat vertex=0,1,3,5,4,2;Position=0,1,2,3,4,5§0,1,3,5§0,2,4
Remove deeper head§Endpoint 2 has its own deeper chain head, so emit [5,6) and jump 2→0.§Intervals=* [5…6);Flat vertex=0,1,3,5,4,*2§2§1
Finish common chain§Now 5 and 0 share head 0. Emit [0,4), covering exactly the remaining path nodes.§Intervals=[5…6),+ [0…4);Flat vertex=+0,+1,+3,+5,4,+2§0,1,3,5,2§0,2,4,1
@18|Residual flow augmentation|Network s→a capacity 3, s→b 2, a→t 2, b→t 3, a→b 1. Max flow is five.
GRAPH§s,9,50;a,50,20;b,50,80;t,91,50§s,a,3,d;s,b,2,d;a,t,2,d;b,t,3,d;a,b,1,d
Level BFS§Shortest routes reach a and b at level 1, t at level 2.§Level=0,1,1,2;Flow=0§s,a,b,t§0,1,2,3
Send 2 via s→a→t§The bottleneck a→t is 2. Residual capacities decrease on forward edges and increase on reverse edges.§Path=s,a,t;Augment=*2;Total=2§s,a,t§0,2
Send 2 via s→b→t§Bottleneck s→b is 2. The first level graph is exhausted.§Path=s,b,t;Augment=*2;Total=4§s,b,t§1,3
Rebuild levels and send 1§The remaining route s→a→b→t has capacity one at all three bottlenecks.§Path=s,a,b,t;Augment=*1;Total=5§s,a,b,t§0,4,3
No residual route§Both original outgoing source edges are exhausted. Flow equals cut capacity 3+2=5.§Total=+5;Source side=s§s§
@19|KMP overlapping matches|Text ababa, pattern aba; pi=[0,0,1]. Track j, the number of matched pattern characters.
Read a§Match pat[0], increase j to 1.§Text=*a,b,a,b,a;Pattern=+a,b,a;Matched j=1;Matches=—
Read b§Extend match to length 2.§Text=a,*b,a,b,a;Pattern=+a,+b,a;Matched j=2;Matches=—
Read a§Full pattern ends here, start=2-3+1=0. Fall back to pi[2]=1, preserving overlap.§Text=a,b,*a,b,a;Pattern=+a,b,a;Matched j=1;Matches=*0
Read b§The retained a allows next b to extend j to 2.§Text=a,b,a,*b,a;Pattern=+a,+b,a;Matched j=2;Matches=0
Read a§Second full match starts at 2. Fall back again to 1.§Text=a,b,a,b,*a;Pattern=+a,+b,+a;Matched j=1;Matches=+0,+2
@20|Manacher even palindrome|String abba illustrates the even radius centered between the two b characters.
Center i=0§No pair can begin to the left of index zero; radius d2[0]=0.§Text=*a,b,b,a;d2=0,–,–,–
Center i=1§The adjacent pair a,b differs. Radius is zero.§Text=*a,*b,b,a;d2=0,0,–,–
Center i=2, radius 1§Positions 1 and 2 both contain b, so the palindrome bb is valid.§Text=a,+b,+b,a;d2=0,0,*1,–
Center i=2, radius 2§Positions 0 and 3 both contain a. Expand to abba; next expansion crosses bounds.§Text=+a,+b,+b,+a;d2=0,0,+2,–
Center i=3§Mirror information gives zero radius, with no further match. Even count is 2: bb and abba.§Text=a,b,*b,*a;d2=0,0,2,0;Even count=+2
@21|LIS minimum tails|Input [3,1,2,2,5,4]. Tails record the best achievable ending value for each length.
Read 3§There is a length-one subsequence ending at 3.§Input=*3,1,2,2,5,4;Tails=3
Read 1§Replace first tail 3 with 1. A smaller tail is easier to extend.§Input=3,*1,2,2,5,4;Tails=*1
Read 2§No tail is ≥2, so append 2 and obtain length two.§Input=3,1,*2,2,5,4;Tails=1,+2
Read another 2§lower_bound finds the existing 2; replace without extending, because LIS is strict.§Input=3,1,2,*2,5,4;Tails=1,*2
Read 5 and 4§Append 5 at length three and replace it with 4. The longest length is three.§Input=3,1,2,2,5,*4;Tails=1,2,+4;LIS length=+3
@22|Digit DP under a bound|Count integers 0…12 whose digit sum is even. Residue is modulo 2; tight=1 means equal to the bound so far.
Empty prefix§Only the empty prefix is tight, with even residue.§Loose even / odd=0,0;Tight even / odd=+1,0
First digit 1, choose 0§Choosing 0 makes the prefix smaller than the bound, producing one loose-even prefix.§Loose even / odd=*1,0;Tight even / odd=0,0
First digit 1, choose 1§Choosing 1 keeps the prefix tight with odd residue.§Loose even / odd=1,0;Tight even / odd=0,*1
Second digit§Loose prefix 0 allows digits 0…9 (five even, five odd). Tight prefix 1 allows 0,1,2; 10 and 11 become loose, 12 remains tight.§Loose even / odd=*6,6;Tight even / odd=0,1
Count even residues§Six loose values are 0,2,4,6,8,11. No tight-even value. Total six.§Answer=+6;Valid=0,2,4,6,8,11
@23|Convex hull lower chain|Sorted points A(0,0),B(1,1),C(2,0),D(2,2). Watch the orientation test remove an interior point.
GRAPH§A,12,78;B,45,40;C,82,78;D,82,10§A,B;B,C;A,C;C,D
Push A and B§Two points always form an initial chain, with no turn to test.§Stack=A,B§A,B§0
Inspect C§cross(A,B,C)=(1×0)-(1×2)=-2: clockwise turn. Pop B.§Stack=A,!B;Cross=!-2§A,B,C§0,1
Push C§The lower chain now uses A→C, skipping the interior candidate B.§Stack=+A,+C§A,C§2
Push D§cross(A,C,D)>0, a left turn, so keep C and append D. The upper-chain pass completes the hull.§Stack=+A,+C,+D§A,C,D§2,3
@24|XOR basis insertion|Insert 6 (110), 5 (101), and 3 (011). The third value is dependent.
Insert 6§Its highest set bit is 2. Store 110 at pivot 2.§Pivots 2…0=*110,000,000;Rank=1
Insert 5§Highest bit 2 collides with 110; eliminate: 101 XOR 110=011. Store at pivot 1.§Pivots 2…0=110,*011,000;Rank=2
Insert 3§011 collides at pivot 1 and reduces to zero. Rank stays 2.§Pivots 2…0=110,011,000;Remainder=+000;Rank=2
Maximize from zero§Use pivot 2 to get 110. Toggling pivot 1 produces 101, which is smaller; retain 110. Maximum is six.§Candidate=+110,!101;Maximum=+6
@25|Mo's moving window|Array [3,1,3,2,1]. Move from query [0,3) to [1,5), tracking distinct counts.
Start empty§The maintained window is [0,0), counts all zero and d=0.§Array=3,1,3,2,1;Range=0…0;Distinct=0
Extend right to 3§Add 3,1,3. The second 3 increases its frequency only, leaving distinct count two.§Array=+3,+1,+3,2,1;Range=0…3;Distinct=*2
Extend right to 5§Add 2 and 1. Value 2 changes from absent to present; repeated 1 does not increase d.§Array=3,1,3,*2,*1;Range=0…5;Distinct=*3
Shrink left to 1§Remove a[0]=3, but another 3 remains in the window, so d stays three.§Array=3,+1,+3,+2,+1;Range=1…5;Distinct=+3
@1|Reset between test cases|Walk through two test cases with an independent accumulator inside solve().
Read case 1§Read n=3 and initialize sum=0 before consuming the elements.§Case=1;Array=3,4,-1;Sum=*0
Process its elements§The running sum goes 3,7,6. The first case prints 6.§Running sum=3,7,+6;Output=6
Start case 2§A fresh invocation of solve creates a new sum=0. A global accumulator would still hold 6 if it were not reset.§Case=2;Array=2,5;Fresh sum=+0;Stale sum=!6
Finish case 2§Read 2 and 5, producing 7. Both results are independent.§Running sum=2,+7;Outputs=+6,+7
@1|Prevent overflow before multiplication|Compare 32-bit multiplication with a widened product using a=50000 and b=50000.
Read operands§Each input fits a signed int, but their product may be too large.§a=50000;b=50000;int maximum=2147483647
Compute the mathematical product§50000×50000 is 2500000000, exceeding the 32-bit signed maximum.§Exact product=*2500000000;Capacity=!2147483647
Cast before multiplying§1LL*a*b makes the intermediate long long. This product fits, and the operation is defined.§Widened operand=50000LL;Product=+2500000000
Avoid late casts§Casting an already-evaluated int product is too late. Signed integer overflow in C++ is undefined behavior.§Safe=+(long long)a × b;Unsafe=!(long long)(a × b)
@2|Coordinate compression|Compress the array [40,-8,40,10,-8] to zero-based ranks, preserving comparisons and duplicates.
Original values§The values are large and sparse. Work from a copy so the original order stays intact.§Original=40,-8,40,10,-8;Copy=40,-8,40,10,-8
Sort the copy§Identical values become adjacent.§Original=40,-8,40,10,-8;Sorted=-8,-8,10,40,40
Deduplicate§erase(unique(...),end()) keeps one copy of each value. Its positions now define ranks.§Distinct values=-8,10,40;Rank=0,1,2
Map to rank§lower_bound locates each original value in the distinct array. The rank vector is [2,0,2,1,0].§Original=40,-8,40,10,-8;Compressed=+2,+0,+2,+1,+0
@2|Order statistics with duplicates|A PBDS tree stores pairs (key, unique ID), allowing duplicate keys without a non-strict comparator.
Insert 8 with ID 0§Start with a single ordered pair. Its key is 8.§Sorted pairs=(8·0);Rank=0
Insert 3 with IDs 1 and 2§Pairs compare lexicographically, so both occurrences of key 3 are kept as separate nodes.§Sorted pairs=*(3·1),*(3·2),(8·0);Rank=0,1,2
Count keys smaller than 8§order_of_key({8,INT_MIN}) counts the two pairs with key 3 and excludes the 8 itself.§Sorted pairs=+(3·1),+(3·2),(8·0);Rank count=+2
Find k-th key§find_by_order(1) returns (3,2), the second pair in sorted order. Erasing that exact pair leaves the other 3.§Before=(3·1),*(3·2),(8·0);After=+(3·1),+(8·0)
@3|Prefix sum and half-open range|Build p for [4,-2,7,1] and evaluate sum([1,3)). Signed inputs work correctly.
Empty prefix§p[0]=0 represents the sum of zero elements.§Array=4,-2,7,1;Prefix=*0,·,·,·,·
First two positions§Extend by a[0]=4, then a[1]=-2. The prefixes are 4 and 2.§Array=+4,+ -2,7,1;Prefix=0,+4,*2,·,·
Finish build§Add 7 and 1 to obtain p[3]=9 and p[4]=10.§Array=4,-2,+7,+1;Prefix=0,4,2,+9,+10
Query [1,3)§Subtract p[1]=4 from p[3]=9. The shared initial prefix cancels, leaving -2+7=5.§Array=4,* -2,*7,1;Prefix=0,*4,2,*9,10;Answer=+5
@3|Monotonic stack: next smaller|For [5,3,4,2], maintain unresolved indices whose values are nondecreasing on the stack.
Read index 0§Push value 5. No later smaller element has appeared yet.§Array=*5,3,4,2;Stack indices=0;Next smaller indices=–,–,–,–
Read index 1§3 is smaller than stack top 5. Pop index 0 and set answer[0]=1, then push index 1.§Array=!5,*3,4,2;Stack indices=1;Next smaller indices=+1,–,–,–
Read index 2§4 is larger than 3, so push index 2. Both remain unresolved.§Array=5,3,*4,2;Stack indices=1,2;Next smaller indices=1,–,–,–
Read index 3§2 is smaller than 4 and 3. Pop both and assign their next smaller index 3. Push index 3.§Array=5,!3,!4,*2;Stack indices=3;Next smaller indices=1,+3,+3,–
Finish§The last index has no smaller successor, so its sentinel answer is n=4.§Next smaller indices=+1,+3,+3,+4
@3|Kadane's maximum subarray|Find the best nonempty subarray of [-2,3,-1,4,-5] by comparing a fresh start against extending the previous subarray.
Initialize§Start cur=ans=-2. This initialization also handles arrays containing only negative numbers.§Array=* -2,3,-1,4,-5;Ending here=-2;Best=-2
Read 3§max(3,-2+3)=3. Restart at index 1 and improve best to 3.§Array=-2,*3,-1,4,-5;Ending here=+3;Best=+3
Read -1§Extending gives 2, better than starting at -1. Overall best stays 3.§Array=-2,3,* -1,4,-5;Ending here=*2;Best=3
Read 4§Extend 2+4=6, beating 4 alone. Best now 6.§Array=-2,+3,+ -1,*4,-5;Ending here=+6;Best=+6
Read -5§The ending sum falls to 1 while the best remains 6. The optimal interval is [1,4).§Array=-2,+3,+ -1,+4,-5;Ending here=1;Best=+6
@4|Extended Euclid and inverse|Find the inverse of 7 modulo 26 by tracking Bézout coefficients through Euclid's recursion.
Euclidean division§26=3×7+5, then 7=1×5+2. GCD is preserved by replacing each pair with its remainder step.§Pairs=(26·7),(7·5),(5·2)
Reach gcd§5=2×2+1, and 2=2×1+0. The gcd is 1, so an inverse exists.§Pairs=(5·2),(2·1),(1·0);gcd=+1
Back-substitute§1=5-2×2=3×5-2×7. Replace 5 with 26-3×7.§Identity=1 = 3×5 − 2×7;Substitution=5 = 26 − 3×7
Normalize coefficient§1=3×26−11×7. The coefficient of 7 is -11, which normalized modulo 26 is 15.§Coefficient=-11;Inverse=+15;Check=7×15 mod 26 = 1
@4|Non-coprime Chinese remainder theorem|Solve x≡2 (mod 6) and x≡5 (mod 9). The two progressions intersect only if their residues agree modulo gcd.
Compare first residues§gcd(6,9)=3, and 5-2=3. Since the difference is divisible by 3, a solution exists.§Residues=2,5;gcd=3;Difference=+3
Write x as a progression§Represent x=2+6k, then 6k≡3 (mod 9). Divide all terms by gcd 3.§Equation=6k ≡ 3 mod 9;Reduced=2k ≡ 1 mod 3
Find multiplier§The inverse of 2 mod 3 is 2. Thus k≡2 mod 3. Pick k=2.§k=*2;Candidate=+14
Check common period§14 mod 6=2 and 14 mod 9=5. lcm(6,9)=18, so all solutions are 14+18t.§First progression=2,8,+14,20,26,+32;Second progression=5,+14,23,+32;Period=+18
@5|Dynamic MEX with duplicates|Maintain counts and the smallest currently missing nonnegative integer during insertions and deletions.
Empty multiset§All candidates 0..4 are missing. MEX starts at 0.§Count for 0…4=0,0,0,0,0;Missing=0,1,2,3,4;MEX=*0
Insert 0 twice§The first insertion removes 0 from missing. A second occurrence only increases its count.§Count for 0…4=*2,0,0,0,0;Missing=1,2,3,4;MEX=+1
Insert 1 and 3§Remove these newly present values from missing. Candidate 2 becomes the smallest absent number.§Count for 0…4=2,*1,0,*1,0;Missing=2,4;MEX=+2
Delete one 0§Its count falls from 2 to 1. Zero is still present, so MEX stays 2.§Count for 0…4=*1,1,0,1,0;Missing=2,4;MEX=+2
Delete final 0§Count becomes 0, so 0 is reinserted in the ordered missing set and is now MEX.§Count for 0…4=*0,1,0,1,0;Missing=+0,2,4;MEX=+0
@5|Interval sweep and covered length|Sweep half-open intervals [1,4), [2,5) and [5,7) to compute their union length and active count.
Record events§Add +1 at each start and -1 at each end. Aggregate events at the same coordinate.§Coordinates=1,2,4,5,7;Delta=1,1,-1,0,-1;Active=0
Visit 1 and 2§From 1 to 2, one interval is active. Length 1 is covered before applying the event at 2.§Gap=*1…2;Active=1;Covered length=1
Visit 4§From 2 to 4, two intervals overlap. Count length 2 once, then apply -1 at coordinate 4.§Gap=*2…4;Active=2;Covered length=3
Visit 5§From 4 to 5, active count is 1. One interval ends and another starts at 5, so net delta is zero.§Gap=*4…5;Active=1;Covered length=4
Visit 7§From 5 to 7, active count remains 1. Apply -1 at 7 to finish. Total coverage is 6.§Gap=+5…7;Active after=0;Covered length=+6
@6|Factorials and inverse factorials|Compute C(5,2) modulo 17 with factorial and inverse-factorial precomputation.
Build factorial table§f[0]=1. Multiply by the next index and reduce mod 17.§Index=0,1,2,3,4,5;f=1,1,2,6,7,1
Invert last factorial§f[5]=1, so iv[5]=powmod(1,15,17)=1.§Index=0,1,2,3,4,5;iv=·,·,·,·,·,*1
Run backward recurrence§iv[i-1]=iv[i]×i mod17. This fills every inverse factorial using the single modular inversion.§Index=0,1,2,3,4,5;iv=1,1,9,3,5,1
Evaluate nCr§C(5,2)=f[5]×iv[2]×iv[3] mod17=1×9×3 mod17=10.§Selected factors=1,9,3;Answer=+10
@6|Matrix multiplication as transitions|Multiply A=[[1,2],[3,0]] by B=[[2,1],[1,4]], following the row-column dot product.
Choose input matrices§Each result cell combines one row of A with one column of B.§A row 0=1,2;A row 1=3,0;B row 0=2,1;B row 1=1,4
Compute C[0][0]§Multiply corresponding row and column entries and add: 1×2+2×1=4.§A row 0=*1,*2;B col 0=*2,*1;C row 0=+4,·;C row 1=·,·
Compute C[0][1]§Use the same A row and second B column: 1×1+2×4=9.§A row 0=*1,*2;B col 1=*1,*4;C row 0=4,+9;C row 1=·,·
Finish row 1§3×2+0×1=6, then 3×1+0×4=3. This completes all four matrix entries.§C row 0=+4,+9;C row 1=+6,+3
@7|Kruskal's minimum spanning tree|Choose minimum-weight connecting edges, rejecting edges that would create cycles.
GRAPH§0,14,52;1,44,15;2,44,85;3,86,52§0,1,1;1,2,2;0,2,3;2,3,4;1,3,5
Sort by weight§The four vertices begin in separate components. The five edges are processed in increasing order.§Edge order=0–1 (1),1–2 (2),0–2 (3),2–3 (4),1–3 (5);Cost=0§§
Accept edges 0–1 and 1–2§Each edge connects different DSU roots, so both belong to the growing forest.§Components=0 1 2,3;Cost=+3§0,1,2§0,1
Reject 0–2§Vertices 0 and 2 already have the same DSU representative. Accepting this edge would form a cycle.§Rejected=!0–2;Cost=3§0,2§2
Accept 2–3§All vertices are connected after three accepted edges. The MST total is 1+2+4=7.§Components=+0 1 2 3;Cost=+7§0,1,2,3§0,1,3
@7|Rollback DSU snapshots|Undo a batch of merges using history length, preserving older connectivity.
Merge 0 and 1§Attach 1 under root 0. Record pair (0,1) in history.§Parents=0,*0,2,3;History=(0·1);Sizes=2,–,1,1
Take snapshot§snapshot() returns history length 1. This will be the state restored later.§Parents=0,0,2,3;Saved snapshot=+1
Merge 1 with 2§find(1)=0; merge root 2 into root 0. Record another pair.§Parents=0,0,*0,3;History=(0·1),(0·2);Sizes=3,–,–,1
Rollback to snapshot 1§Pop (0,2), decrement size[0] by size[2] and restore parent[2]=2. The older merge remains intact.§Parents=0,0,+2,3;History=(0·1);Sizes=+2,–,+1,1
@8|Fenwick tree point update|For eight elements, add 5 at public index 2. The internal index is 3, and lowbit jumps identify containing blocks.
Translate index§The public index 2 becomes internal index i=3. The Fenwick blocks that contain it need +5.§Public index=2;Internal index=*3;Updated cells=–
Update t[3]§lowbit(3)=1. Add 5 to this one-element block, then move to 3+1=4.§Internal i=*3;Covered indices=2;Updated cells=+3
Update t[4]§lowbit(4)=4. Its block covers public indices 0..3. Add 5, then jump to 8.§Internal i=*4;Covered indices=0,1,2,3;Updated cells=3,+4
Update t[8]§lowbit(8)=8. The block covers all eight values. Jump to 16 and stop because it exceeds n.§Internal i=*8;Covered indices=0,1,2,3,4,5,6,7;Updated cells=+3,+4,+8
@8|Sparse table overlapping RMQ|Find the minimum of [1,6) in [7,4,6,2,8,3] using two length-4 blocks.
Build level 0§The table starts with a copy of the original array for single-element queries.§Index=0,1,2,3,4,5;Level 0=7,4,6,2,8,3
Build length-2 blocks§Each level-1 entry is min of adjacent length-1 entries. The last start does not fit.§Level 0=7,4,6,2,8,3;Level 1=4,4,2,2,3,·
Build length-4 blocks§Combine two consecutive length-2 blocks. For start indices 0,1,2 the minimum is 2.§Level 1=4,4,2,2,3;Level 2=2,2,2,·,·,·
Query [1,6)§Length 5 gives j=2. Use blocks [1,5) and [2,6), both minimum 2. Overlap is harmless for min.§Array=7,*4,+6,+2,+8,*3;Block minima=2,2;Answer=+2
@9|Segment tree point assignment|Assign a[2]=8 in the array [1,2,3,4]. Only its ancestor sums need recomputation.
Build existing tree§Leaves are the original values. Parent sums are 1+2=3 and 3+4=7. Root sum is 10.§Root=10;Children=3,7;Leaves=1,2,3,4
Replace leaf§Set the leaf corresponding to public index 2 to 8.§Root=10;Children=3,7;Leaves=1,2,*8,4
Recompute its parent§The right child aggregate changes to 8+4=12. The left aggregate is untouched.§Root=10;Children=3,*12;Leaves=1,2,8,4
Recompute root§Merge children to obtain 3+12=15. The update has touched only one root-to-leaf path.§Root=+15;Children=+3,+12;Leaves=1,2,8,4
@9|Merge maximum-subarray nodes|Merge segment A=[-2,3] and B=[4,-1] with the reference's empty-allowed Node fields.
Compute node A§Total sum is 1, best prefix 1, best suffix 3 and best subarray 3.§Fields=sum,pre,suf,best;Node A=1,1,3,3
Compute node B§Total 3, best prefix 4, best suffix 3 and best subarray 4.§Fields=sum,pre,suf,best;Node B=3,4,3,4
Check crossing choice§A.suf+B.pre=3+4=7, better than best entirely within A or B.§Local best A=3;Local best B=4;Crossing=+7
Merge all fields§Sum=4. Prefix=max(1,1+4)=5. Suffix=max(3,3+3)=6. Best=7.§Array=-2,+3,+4,-1;Merged node=+4,+5,+6,+7
@10|Partial overlap range add|In [1,2,3,4], apply +3 only on [1,3). Each recursive branch has a different overlap type.
Root overlap§The root [0,4) is partially covered. Split into [0,2) and [2,4).§Ranges=*0…4;Root sum=10;Query=1…3
Visit left child§[0,1) has no overlap. [1,2) is fully covered, so add 3 to its value and tag.§Leaves=1,*5,3,4;Left child sum=+6
Visit right child§[2,3) is fully covered and receives +3. [3,4) is outside the query.§Leaves=1,5,*6,4;Right child sum=+10
Merge sums§Root sum becomes 6+10=16. Exactly two elements were updated.§Leaves=1,+5,+6,4;Root sum=+16
@10|Compose assignment and addition tags|When a segment supports both assignments and additions, operation order determines the lazy state.
Initial segment§A length-3 segment contains [2,4,6] with sum 12 and no pending tag.§Values=2,4,6;Sum=12;Pending=none
Add 5 throughout§The sum increases by 5×3=15. The pending addition is +5.§Logical values=7,9,11;Sum=*27;Pending=add 5
Assign 2 throughout§Assignment replaces every previous value and cancels the old pending addition.§Logical values=2,2,2;Sum=*6;Pending=assign 2
Add 4 afterward§A later addition composes with the assignment, resulting in assign 6. The new sum is 18.§Logical values=+6,+6,+6;Sum=+18;Pending=+assign 6
@11|Kahn's topological sort|Remove prerequisites from DAG 0→2, 1→2, 2→3. Indegrees count unresolved incoming edges.
GRAPH§0,15,20;1,15,78;2,55,50;3,88,50§0,2,,d;1,2,,d;2,3,,d
Initialize indegrees§Vertices 0 and 1 have indegree zero, so both enter the queue.§Indegree=0,0,2,1;Queue=0,1;Order=–§0,1§
Pop 0§Remove 0→2, lowering indegree[2] to 1. It still has an unresolved prerequisite.§Indegree=0,0,*1,1;Queue=1;Order=0§0,2§0
Pop 1§Remove 1→2, reducing indegree[2] to zero. Enqueue 2.§Indegree=0,0,+0,1;Queue=2;Order=0,1§1,2§1
Pop 2 and 3§Removing 2→3 makes vertex 3 ready. Pop it last. All vertices were emitted in valid order.§Indegree=0,0,0,0;Queue=empty;Order=+0,+1,+2,+3§2,3§2
@11|Detect an odd cycle with BFS coloring|Try to two-color a triangle 0–1–2–0. A conflict demonstrates why this graph is nonbipartite.
GRAPH§0,50,10;1,16,82;2,84,82§0,1;0,2;1,2
Color source§Choose color 0 for vertex 0. Other vertices are uncolored.§Color=0,–,–;Queue=0§0§
Expand source§Neighbors 1 and 2 both receive opposite color 1, then enter the queue.§Color=0,*1,*1;Queue=1,2§1,2§0,1
Inspect edge 1–2§Both endpoints already have color 1, violating the condition that neighboring vertices must be different.§Color=0,!1,!1;Conflict=!1–2§1,2§2
Reject coloring§Every alternate-color walk around a three-edge cycle returns to its start with the opposite required color. An odd cycle proves impossibility.§Result=!Not bipartite§0,1,2§0,1,2
@12|0–1 BFS with a deque|Compare a free route against a paid route in a directed graph with only weights 0 and 1.
GRAPH§0,10,50;1,50,18;2,50,82;3,89,50§0,1,1,d;0,2,0,d;2,1,0,d;1,3,1,d
Start from 0§Initialize all distances to infinity except the source. Push the source into the deque.§Distances=0,∞,∞,∞;Deque=0§0§
Expand 0§The weight-1 edge to 1 is added to the back. The weight-0 edge to 2 is added to the front.§Distances=0,*1,*0,∞;Deque=*2,1§1,2§0,1
Expand 2§Free edge 2→1 improves d[1] from 1 to 0. Push vertex 1 to the front again.§Distances=0,+0,0,∞;Deque=*1,1§2,1§2
Expand 1§The paid edge to 3 sets its distance to 1. Remaining queued entries cannot improve it further.§Distances=+0,+0,+0,+1;Deque=1,3;Minimum paid edges=+1§1,3§3
@12|Bellman–Ford negative cycle|Starting from 0, edges are 0→1 (0), 1→2 (-2), and 2→1 (1). A reachable negative cycle keeps improving distances.
GRAPH§0,10,50;1,47,50;2,84,50§0,1,0,d;1,2,-2,d;2,1,1,d
Initial distances§Only source 0 is reachable. Use the listed edge order for each full pass.§Distances=0,∞,∞;Pass=0§0§
Pass 1§0→1 sets d[1]=0. 1→2 sets d[2]=-2. Then 2→1 improves d[1] to -1.§Distances=0,* -1,* -2;Pass=1§1,2§0,1,2
Pass 2§Another traversal of the cycle decreases distances by one each time.§Distances=0,* -2,* -3;Pass=2§1,2§1,2
Pass 3 (n-th pass)§Distances still improve: d[1]=-3 and d[2]=-4. A finite shortest path would use at most n-1 edges, so this certifies a reachable negative cycle.§Distances=0,! -3,! -4;Result=!Negative cycle§1,2§1,2
@12|Floyd–Warshall through an intermediary|Improve all-pairs distances through each possible intermediate vertex. Directed edges 0→1=4, 1→2=2, 0→2=9.
GRAPH§0,14,72;1,50,18;2,86,72§0,1,4,d;1,2,2,d;0,2,9,d
Initial distances§Set zero diagonals, known edge weights and infinity for missing paths.§From 0=0,4,9;From 1=∞,0,2;From 2=∞,∞,0§0,1,2§0,1,2
Allow intermediary 0§No two-leg route through vertex 0 improves any current distance.§From 0=0,4,9;From 1=∞,0,2;From 2=∞,∞,0§0§
Allow intermediary 1§The route 0→1→2 costs 4+2=6, improving direct distance 9.§From 0=0,4,*6;From 1=∞,0,2;From 2=∞,∞,0§1§0,1
Allow intermediary 2§No further improvement is possible. The final shortest 0→2 distance is 6.§From 0=0,4,+6;From 1=∞,0,2;From 2=∞,∞,0§0,1,2§0,1
@13|Encode a 2-SAT clause|For clause (a OR b), add implications ¬a→b and ¬b→a. Truth encoding uses two nodes per variable.
GRAPH§a,16,18;¬a,16,84;b,84,18;¬b,84,84§¬a,b,,d;¬b,a,,d
Encode literals§For two variables a and b, their true/false literals are 0,1 and 2,3. XOR 1 flips any literal.§a=0,1;b=2,3§a,¬a,b,¬b§
Add implication ¬a→b§If a is false, b must be true for the clause to hold.§Condition=¬a;Required=*b§¬a,b§0
Add implication ¬b→a§Symmetrically, b being false forces a true.§Condition=¬b;Required=*a§¬b,a§1
Check assignments§Only a=false and b=false violates both implications. The other three assignments satisfy the clause.§False·False=!invalid;False·True=+valid;True·False=+valid;True·True=+valid§a,b§0,1
@13|Contradiction in a 2-SAT SCC|The clauses (a) and (¬a) force mutually opposite truth values, represented by a two-vertex directed cycle.
GRAPH§a,22,50;¬a,78,50§a,¬a,↔
Force a§The clause (a OR a) adds implication ¬a→a. A false a must become true.§Constraint=*a;Implication=¬a → a§¬a,a§0
Force ¬a§The clause (¬a OR ¬a) adds implication a→¬a.§Constraint=*¬a;Implication=a → ¬a§a,¬a§0
Run SCC§Both literals reach each other, so they are assigned the same component ID.§SCC of a=0;SCC of ¬a=0§a,¬a§0
Reject formula§If both literal and negation are in one SCC, every truth choice forces its opposite. No satisfying assignment exists.§Result=!UNSATISFIABLE§a,¬a§0
@14|Articulation vertex versus bridge|Join two triangles at a common vertex 1. Removing 1 disconnects the graph even though every edge lies on a cycle.
GRAPH§0,12,18;1,50,50;2,12,82;3,88,18;4,88,82§0,1;1,2;2,0;1,3;3,4;4,1
Explore left cycle§DFS enters vertices in order 0,1,2. Back-edge 2→0 lowers low[2] to 0, so 1–2 is not a bridge.§tin=0,1,2,–,–;low=0,1,*0,–,–§0,1,2§0,1,2
Explore right cycle§From 1, DFS enters 3 then 4. Its back-edge to 1 lowers low[4] to 1.§tin=0,1,2,3,4;low=0,0,0,3,*1§1,3,4§3,4,5
Return from 3§Propagate low[3]=1. It equals tin[1], so the bridge test fails but the articulation test succeeds.§low child=1;tin parent=1;Bridge=!No;Articulation=+1§1,3§3
Remove vertex 1§The edges 0–2 and 3–4 remain in separate components. Vertex 1 is the articulation point.§Components=+0 2,+3 4;Removed=!1§0,2,3,4§2,4
@14|Hierholzer's Euler circuit|Traverse the triangle 0–1–2–0, consuming each undirected edge ID exactly once.
GRAPH§0,50,12;1,18,83;2,82,83§0,1;1,2;2,0
Start at 0§All vertices have even degree and the graph is connected. Start a stack with vertex 0.§Stack=0;Output reversed=–§0§
Consume edge IDs 0 and 1§Walk from 0 to 1 and then to 2, marking both edges used. Each opposite adjacency record shares its ID.§Stack=0,1,2;Used edges=0,1§0,1,2§0,1
Consume final edge 2§Walk 2→0 using the last edge. The current top has no unused outgoing edge.§Stack=0,1,2,0;Used edges=+0,+1,+2§0,2§2
Backtrack and reverse§Pop each vertex when no unused edge remains, append to output, then reverse the output. This gives the circuit 0→1→2→0.§Reversed output=0,2,1,0;Euler circuit=+0,+1,+2,+0§0,1,2§0,1,2
@15|Binary lifting a k-th ancestor|A rooted chain 0–1–2–3–4–5–6. To jump from vertex 6 by k=5, use the set bits of 101₂.
GRAPH§0,8,50;1,22,50;2,36,50;3,50,50;4,64,50;5,78,50;6,92,50§0,1;1,2;2,3;3,4;4,5;5,6
Precompute powers of two§For vertex 6, its 1-, 2-, and 4-step ancestors are 5,4,2 respectively.§Jump length=1,2,4;up[j][6]=5,4,2;Current vertex=6§6§
Process least significant bit§5 has bit 0 set. Jump one step from 6 to 5.§Binary k=1 0 1;Jump=*1;Current vertex=*5§5,6§5
Skip bit 1§The middle bit is zero, so do not take a two-step jump.§Binary k=1 0 1;Jump=skip 2;Current vertex=5§5§
Process bit 2§Jump four steps from 5 to vertex 1, consuming all five total steps.§Jump=*4;Ancestor=+1§1,2,3,4,5§1,2,3,4
@15|Find a vertex on a tree path|For path 4→1→0→2→5, answer k=3 using the LCA and distances from both endpoints.
GRAPH§0,50,10;1,20,42;2,80,42;4,20,83;5,80,83§0,1;0,2;1,4;2,5
Find branch point§The LCA of 4 and 5 is 0. Each endpoint is two edges from the LCA, making path length 4.§Path=4,1,*0,2,5;Distance from u to LCA=2;Distance from v to LCA=2§0,4,5§
Validate k§The requested offset 3 satisfies 0≤k≤4. It is on the downward side because k>2.§Offsets=0,1,2,*3,4;Path=4,1,0,*2,5§2§
Convert to jump from v§The distance remaining from v is a+b-k=4-3=1. Instead of moving downward from the LCA, jump upward once from 5.§From v=5;Jump=*1§5,2§3
Return vertex 2§The vertex reached by that one-step climb is exactly the third vertex after u along the path.§Answer=+2§2§3
@16|Tree diameter with two traversals|Find diameter endpoints on tree 0–1, 1–2, 2–3, 1–4 by running BFS twice.
GRAPH§0,8,50;1,30,50;2,61,50;3,90,50;4,30,85§0,1;1,2;2,3;1,4
First traversal from 0§Compute distances to every vertex. The farthest vertex is 3 at distance 3.§Distances=0,1,2,*3,2;Endpoint a=3§0,3§0,1,2
Second traversal from 3§Now compute distances from a=3. Vertices 0 and 4 both reach a maximum distance of 3.§Distances=+3,2,1,0,+3;Endpoint b=0§3,0§2,1,0
Recover diameter path§Choose endpoint 0. The unique longest path 3→2→1→0 has three edges.§Path=+3,+2,+1,+0;Length=+3§0,1,2,3§0,1,2
Eccentricity via endpoints§For example, vertex 4 has distances 3 to 3 and 2 to 0. Its eccentricity is max(3,2)=3.§Vertex=4;Dist to a=3;Dist to b=2;Eccentricity=+3§4,3,0§3,1,2,0
@16|Offline path additions with tree differences|Add 1 to every vertex on path 2–1–3 of tree 0–1 with children 2 and 3 under 1.
GRAPH§0,50,9;1,50,37;2,23,82;3,77,82§0,1;1,2;1,3
Mark endpoint differences§Start with zero difference array. Add one at each endpoint 2 and 3.§Difference=0,0,*1,*1§2,3§
Subtract at LCA and its parent§LCA is 1. Subtract one at 1 and one at parent[1]=0. These cancel contributions above and at the branch point correctly.§Difference=* -1,* -1,1,1§0,1§0
Accumulate children into parent§Working in reverse tree order, add d[2] and d[3] into d[1]. It rises from -1 to 1.§Difference=-1,+1,+1,+1§1,2,3§1,2
Accumulate into root§Add d[1]=1 into d[0]=-1, obtaining zero at root. Final values mark exactly vertices 1,2,3.§Vertex values=0,+1,+1,+1§1,2,3§1,2
@17|Subtree intervals after HLD|Heavy-first preorder makes both chains and rooted subtrees contiguous. Use the same positions for efficient subtree aggregates.
GRAPH§0,50,8;1,27,36;2,78,36;3,13,64;4,45,64;5,13,90§0,1;0,2;1,3;1,4;3,5
Heavy child choices§The heavy path is 0→1→3→5. Visit it before light children 4 and 2.§Flat vertices=0,1,3,5,4,2;Position=0,1,2,3,4,5§0,1,3,5§0,2,4
Subtree rooted at 1§Position of 1 is 1 and its size is 4. All its descendants occupy flat range [1,5).§Flat vertices=0,+1,+3,+5,+4,2;Node subtree=+1…5§1,3,5,4§2,3,4
Subtree edge values§Store each edge at the position of its deeper endpoint. Exclude position 1 because the edge 0–1 enters the subtree from outside.§Flat edge endpoints=–,1,*3,*5,*4,2;Internal edge range=+2…5§3,5,4§2,3,4
Query using one interval§For values corresponding to node IDs plus one, positions 1..4 contain 2,4,6,5, giving the subtree node sum 17.§Flat values=1,+2,+4,+6,+5,3;Subtree sum=+17§1,3,4,5§2,3,4
@17|Node values versus edge values|For path 4→1→3→5, decompose the same endpoints once for a node query and once for an edge query.
GRAPH§0,50,8;1,27,36;2,78,36;3,13,64;4,45,64;5,13,90§0,1;0,2;1,3;1,4;3,5
Flattened positions§Heavy-first order is 0,1,3,5,4,2. Query endpoints 4 and 5 have positions 4 and 3.§Flat vertices=0,1,3,5,*4,2;Position=0,1,2,3,4,5§4,5§
Consume light chain of 4§The head of 4 is itself. Both node and edge versions emit [4,5), then jump to parent 1.§Node intervals=*4…5;Edge intervals=*4…5§4,1§3
Finish node path§Both endpoints now share head 0, with LCA 1 at position 1. Emit [1,4) to include the LCA itself.§Flat vertices=0,+1,+3,+5,+4,2;Node intervals=4…5,+1…4§1,3,4,5§2,3,4
Finish edge path§For edge=true, exclude pos[LCA]=1. Emit [2,4), covering edges 1–3 and 3–5 in addition to previously emitted 1–4.§Flat endpoints=0,!1,+3,+5,+4,2;Edge intervals=4…5,+2…4§1,3,4,5§2,3,4
@18|Augmenting paths in bipartite matching|Match left A,B to right X,Y with allowed pairs A–X, A–Y and B–X. A greedy first match needs rerouting.
GRAPH§S,8,50;A,32,20;B,32,80;X,68,20;Y,68,80;T,92,50§S,A,1,d;S,B,1,d;A,X,1,d;A,Y,1,d;B,X,1,d;X,T,1,d;Y,T,1,d
Build unit-capacity flow network§Each left vertex can receive one unit from S, each right vertex can send one unit to T, and each allowed pair has capacity one.§Matching=empty;Flow=0§S,A,B,X,Y,T§
First augmentation§Send one unit S→A→X→T. A is matched to X, and B is unmatched.§Matches=*A–X;Flow=1§S,A,X,T§0,2,5
Find residual rerouting§From B, use free edge to X, then residual reverse X→A to cancel A–X. Continue through A→Y→T.§Residual path=S,B,X,A,Y,T;Undo=!A–X§B,X,A,Y,T§1,4,-3,3,6
New matching§After augmenting, A is matched to Y and B is matched to X. Every left and right vertex is used once.§Matches=+A–Y,+B–X;Maximum matching=+2§A,B,X,Y§3,4
@18|Extract a min cut from residual reachability|A network has S→A capacity 5, A→T capacity 2, S→B capacity 4 and B→T capacity 1. Max flow will saturate the outgoing edges of A and B.
GRAPH§S,10,50;A,50,18;B,50,82;T,90,50§S,A,5,d;A,T,2,d;S,B,4,d;B,T,1,d
Send flow through A§The bottleneck A→T is 2. Send two units, leaving residual 3 on S→A and 0 on A→T.§Forward residual=3,0,4,1;Flow=2§S,A,T§0,1
Send flow through B§Send one unit through S→B→T. There is residual capacity 3 on S→B, but none on B→T.§Forward residual=3,0,3,0;Flow=+3§S,B,T§2,3
Reachability after max flow§From S, residual capacities allow reaching A and B. The edges to T have zero residual capacity, so T is unreachable.§Source side=+S,+A,+B;Sink side=T§S,A,B§0,2
Compute cut capacity§Original crossing capacities are A→T=2 and B→T=1. Their sum 3 equals the attained flow, certifying optimality.§Cut edges=A→T (2),B→T (1);Min-cut capacity=+3§A,B,T§1,3
@19|Build the prefix function with fallback|For string ababaca, compute the longest proper prefix that is also a suffix at every index. Observe a multi-step fallback on c.
First character§pi[0]=0 because a single character has no nonempty proper border.§String=*a,b,a,b,a,c,a;pi=0,·,·,·,·,·,·
Process b and a§b has no border. At index 2, the final a matches the first a, so pi[2]=1.§String=a,b,*a,b,a,c,a;pi=0,0,+1,·,·,·,·
Extend the current pattern§The next b and a extend borders to lengths 2 and 3.§String=a,b,a,b,*a,c,a;pi=0,0,1,+2,+3,·,·
Fallback at c§Starting j=3, c differs from s[3]=b. Fall back to pi[2]=1 and try b, then pi[0]=0 and try a. All fail, so pi[5]=0.§String=a,b,a,b,a,!c,a;Fallback j=3,1,0;pi=0,0,1,2,3,*0,·
Finish§The final a matches s[0], giving pi[6]=1. The whole string's longest proper border has length one.§String=a,b,a,b,a,c,*a;pi=0,0,1,2,3,0,+1
@19|Z-function reuse of a matched box|Compute Z values of aabaaa. The interval [l,r) records the farthest prefix-matching region found so far.
Initialize Z§z[0]=6 by convention. All other positions are initially unknown.§String=a,a,b,a,a,a;Z=6,·,·,·,·,·;Box=empty
Process i=1 and 2§At 1, one a matches then b differs. At 2, b differs immediately from the prefix a.§String=a,*a,*b,a,a,a;Z=6,1,0,·,·,·;Box=1…2
Start a new box at 3§Suffix aaa matches the prefix aab for two characters, then stops at the mismatch. Set box [3,5).§String=a,a,b,+a,+a,a;Z=6,1,0,*2,·,·;Box=3…5
Reuse at i=4§i is inside the box, so start with min(z[1],5-4)=1. Extension matches one more a, updating z[4]=2 and box [4,6).§String=a,a,b,a,*a,*a;Z=6,1,0,2,+2,·;Box=4…6
Finish i=5§Reuse min(z[1],6-5)=1. No extension beyond string bounds is possible.§Z=+6,+1,+0,+2,+2,+1
@19|Substring rolling hash|For a readable toy example, use base 10 with a→1, b→2, c→3 and demonstrate the same prefix subtraction as the 64-bit reference.
Compute prefix hashes§For string ababa, append each digit by multiplying the previous hash by 10 and adding the next character value.§String=a,b,a,b,a;Prefix h=0,1,12,121,1212,12121
Select first substring§Substring [0,3) is aba. Its hash is h[3]-h[0]×10³=121.§String=*a,*b,*a,b,a;H(0·3)=+121
Select second substring§Substring [2,5) is also aba. Its raw prefix h[5]=12121 contains the earlier ab.§String=a,b,*a,*b,*a;Raw prefix=12121;Earlier prefix=12
Cancel earlier prefix§Subtract h[2]×10³=12000 to obtain 121. Equal-length hash values match. Real rolling hashes may collide, so use verification when needed.§Normalized hash 1=121;Normalized hash 2=121;Comparison=+equal
@20|Insert and query trie prefixes|Insert app, apple and apt. The passing count represents every word beneath a prefix, while end counts complete words.
GRAPH§R,10,53;a,28,53;p,47,53;p2,65,22;t,65,83;l,81,22;e,96,22§R,a;a,p;p,p2;p,t;p2,l;l,e
Insert app§Traverse a→p→p2. Increment passing count along the path and mark the last node as a word ending.§Words=app;Count ap=1;Exact app=1§R,a,p,p2§0,1,2
Insert apple§Reuse existing app prefix, then create edges l and e. Increase passing counts on reused nodes and mark e as a word ending.§Words=app,apple;Count app=2;Exact app=1§a,p,p2,l,e§0,1,2,4,5
Insert apt§Reuse ap, then branch to t. The prefix ap now represents 3 words.§Words=app,apple,apt;Count ap=+3;Exact ap=0§a,p,t§0,1,3
Query prefix app§Following app reaches p2. cnt=2 includes both app and apple, while end=1 counts only the exact word app.§Prefix count app=+2;Exact app=+1§p2§2
@20|Odd Manacher radius and mirror reuse|String abacaba has a length-7 palindrome centered at index 3. Later centers can reuse radii mirrored within its bounds.
Center 1§Characters at positions 0 and 2 are both a. The palindrome aba has radius 2 including its center.§String=+a,*b,+a,c,a,b,a;Odd radii=1,2,·,·,·,·,·;Box=0…2
Center 2§The neighboring characters b and c differ, giving radius 1 at index 2.§String=a,b,*a,c,a,b,a;Odd radii=1,2,1,·,·,·,·
Center 3§Expand c symmetrically through a/a, b/b and a/a. The radius becomes 4 and the box covers the entire string.§String=+a,+b,+a,*c,+a,+b,+a;Odd radii=1,2,1,*4,·,·,·;Box=0…6
Reuse at center 5§Centers 4,5,6 mirror 2,1,0. At 5, start with min(d1[1],r-i+1)=2 and find no extension beyond the boundary.§String=a,b,a,c,+a,*b,+a;Odd radii=1,2,1,4,1,+2,1
Count odd palindromes§Sum all odd radii: 1+2+1+4+1+2+1=12. No even palindrome exists because adjacent letters differ.§Odd radii=+1,+2,+1,+4,+1,+2,+1;Total=+12
@21|0/1 knapsack: descending capacity|Capacity W=5. Items (weight,value)=(2,4) and (3,7). Descending capacity prevents reusing an item within its own pass.
Initialize dp§dp[c]=0 for every capacity because an empty selection is allowed.§Capacity=0,1,2,3,4,5;DP=0,0,0,0,0,0
Process item weight 2§Scan capacities 5 down to 2, adding value 4 to an old state. Capacities 2..5 can each hold the item once.§Capacity=0,1,2,3,4,5;DP=0,0,+4,+4,+4,+4
Process item weight 3 at c=5§Compare old dp[5]=4 against old dp[2]+7=11. Store 11 for both items together.§Capacity=0,1,2,3,4,*5;DP=0,0,4,4,4,+11
Finish lower capacities§At c=4 and c=3, the best is the second item alone with value 7. DP[5] remains 11.§Capacity=0,1,2,3,4,5;DP=0,0,4,+7,+7,+11
@21|LCS with one rolling row|Compute LCS length of A=abc and B=ac with the reference's diag/old update order.
Base row§The empty first string has LCS length 0 against every prefix of ac.§B prefix=empty,a,ac;DP=0,0,0
Process a§Match a at j=1 to diagonal+1. Mismatch against c at j=2 takes max(above,left).§B prefix=empty,a,ac;DP=0,+1,*1
Process b§Both comparisons mismatch. The previous length-1 subsequence remains optimal.§B prefix=empty,a,ac;DP=0,1,1
Process c§At j=2 the saved old diagonal is 1, so matching c extends the LCS to length 2.§B prefix=empty,a,ac;DP=0,1,+2;LCS=ac
@21|Subset sum bitset shifts|Given weights 2,3,4 and maximum tracked sum 9, set bit s when some subset sums to s.
Initial bitset§Only sum 0 is possible using the empty subset.§Sum=0,1,2,3,4,5,6,7,8,9;Reachable=+1,0,0,0,0,0,0,0,0,0
Process 2§Shift the old bitset left by two and OR it into the original. New sum 2 becomes reachable.§Sum=0,1,2,3,4,5,6,7,8,9;Reachable=1,0,*1,0,0,0,0,0,0,0
Process 3§Shift reachable sums 0 and 2 by three, creating 3 and 5. Retain 0 and 2.§Reachable sums=0,2,+3,+5
Process 4§Shift old sums by four, creating 4,6,7,9. Union with old sums gives all achievable totals.§Reachable sums=+0,+2,+3,+4,+5,+6,+7,+9;Unreachable=!1,!8
@22|Interval DP: adjacent pile merging|For piles [4,2,7], minimize total merge cost by considering every possible final split.
Base intervals§A single pile needs no merges, so dp[i][i+1]=0.§Piles=4,2,7;Length 1 cost=0,0,0
Compute length-two intervals§Merging piles 4 and 2 costs 6, while merging 2 and 7 costs 9.§Length 2 intervals=0…2,1…3;Costs=+6,+9
Try final split k=1§Leave pile 4 alone and first merge 2 with 7. Final total is 0+9+13=22.§Split=4 | 2 7;Partial cost=9;Final merge=13;Total=22
Try final split k=2§First merge 4 with 2, then merge resulting weight 6 with 7. Total is 6+13=19.§Split=4 2 | 7;Partial cost=6;Final merge=13;Total=+19
Choose optimum§dp[0][3]=min(22,19)=19. Length order ensured both smaller interval costs were already known.§Candidates=22,+19;Minimum=+19
@22|Monotone convex hull trick|Minimize y for lines y=3x, y=x+4 and y=-x+10 inserted in decreasing slope order.
Insert first two lines§Their intersections determine where a later line starts beating the earlier one. a and b intersect at x=2.§Hull=3x,x+4;Intersection=2
Insert third line§b and c intersect at x=3. Since 2<3, the middle line remains optimal over part of the x-axis.§Hull=3x,x+4,-x+10;Switch points=2,3
Query x=1§Evaluate first two lines: 3 and 5. The first has lower value and remains at front.§Line values=+3,5,9;Minimum=+3
Query x=3§First line gives 9, second gives 7, third gives 7. Pop the obsolete first and then the tied middle line because queries never decrease.§Line values=!9,!7,+7;Hull=-x+10;Minimum=+7
Query x=8§Only the last line can be optimal for subsequent increasing x. Its value is 2.§Hull=-x+10;Minimum=+2
@23|Orientation and segment intersection|Segments A(0,0)→B(4,4) and C(0,4)→D(4,0) intersect because both endpoint pairs have opposite orientations.
GRAPH§A,15,84;B,85,16;C,15,16;D,85,84§A,B;C,D
Test C relative to AB§cross(A,B,C)=4×4−4×0=16, positive. C lies to the left of the directed segment AB.§cross AB with C=+16;Sign=+positive§A,B,C§0
Test D relative to AB§cross(A,B,D)=4×0−4×4=-16, negative. C and D lie on opposite sides of AB.§cross AB with D=! -16;Signs=+opposite§A,B,D§0
Test A and B relative to CD§cross(C,D,A)=-16 and cross(C,D,B)=16. The second pair of signs is also opposite.§cross CD with A=-16;cross CD with B=16;Signs=+opposite§A,B,C,D§1
Conclude proper intersection§Both strict orientation products are negative. The segments cross at (2,2). For zero orientations, test endpoints on the other closed segment instead.§Intersection=+ (2·2);Result=+YES§A,B,C,D§0,1
@23|Shoelace polygon area|Compute the area of rectangle (0,0),(3,0),(3,2),(0,2) using twice signed area.
GRAPH§A,16,84;B,84,84;C,84,16;D,16,16§A,B;B,C;C,D;D,A
Edge A→B§Add 0×0−0×3=0 to the accumulator.§Edge=A→B;Term=0;Area2=0§A,B§0
Edge B→C§Add 3×2−0×3=6.§Edge=B→C;Term=*6;Area2=6§B,C§1
Edge C→D§Add 3×2−2×0=6 again. The accumulated twice-area becomes 12.§Edge=C→D;Term=*6;Area2=12§C,D§2
Close polygon D→A§The last determinant is 0. Take absolute value to get twice area 12, or actual area 6.§Area2=+12;Area=+6§A,B,C,D§3
@24|Nim winning move|Normal-play heaps [3,4,5] have total XOR 2. Find a legal move that makes the XOR zero.
Compute XOR§3 XOR 4 XOR 5 = 2, which is nonzero. The first player can force a win.§Heaps=3,4,5;Binary=011,100,101;Total XOR=*010
Try heap 3§3 XOR 2=1, which is smaller than 3. Remove two stones from this heap.§Old heap=*3;New heap=+1;Removed=2
Apply winning move§New heaps are [1,4,5]. Their XOR is 1 XOR 4 XOR 5=0.§Heaps=+1,4,5;Binary=001,100,101;Total XOR=+000
Opponent is losing§Any legal move changes one heap and makes XOR nonzero. A winning response can restore zero again until the game ends.§Position=+XOR zero;Next player=!Losing with optimal play
@24|Maximum XOR with a binary trie|Store keys 2=010, 5=101 and 6=110. Query x=3=011, choosing opposite bits where possible.
GRAPH§R,50,8;0,24,34;1,76,34;01,24,63;10,63,63;11,88,63;010,24,90;101,63,90;110,88,90§R,0,0;R,1,1;0,01,1;1,10,0;1,11,1;01,010,0;10,101,1;11,110,0
Inspect most significant bit§x has bit 2 equal to 0. The root has branch 1, so choose it and set XOR result bit 2 to 1.§Query bits=0,1,1;Chosen prefix=*1;XOR bits=1,·,·§R,1§1
Inspect bit 1§x has bit 1 equal to 1. Branch 0 exists under prefix 1 (key 5), so choose it and set result bit 1.§Chosen prefix=*1 0;XOR bits=1,1,·§1,10§3
Inspect bit 0§Query bit is 1. The only branch under prefix 10 is 1, so use equal bit and result bit 0 is zero.§Chosen key=101;XOR bits=+1,+1,0§10,101§6
Return maximal XOR§3 XOR 5=6, which exceeds 3 XOR 6=5 and 3 XOR 2=1.§Candidates=1,+6,5;Maximum=+6§R,1,10,101§1,3,6
@25|Meet-in-the-middle subset sums|Count subsets of [1,2,3,-1] summing to 3 by enumerating the two halves separately.
Split array§Divide into L=[1,2] and R=[3,-1]. Each half has only four possible subsets instead of sixteen full subsets.§Left=1,2;Right=3,-1
Enumerate both halves§Include the empty sum and all combinations. Left sums are 0,1,2,3. Right sums are 0,3,-1,2.§Left sums=0,1,2,3;Right sums=0,3,-1,2
Sort right sums§Sorting makes it possible to count each matching complement by equal_range, including duplicates if present.§Left sums=0,1,2,3;Sorted right=-1,0,2,3
Search complements§For left sums 0,1,2,3, required right sums are 3,2,1,0. Match counts are 1,1,0,1 respectively.§Needed=3,2,1,0;Match counts=+1,+1,0,+1;Subset count=+3
@25|Assignment DP over bitmasks|Two people and two jobs have costs [[4,1],[2,3]]. A state records which jobs have already been assigned.
Base mask 00§No jobs are used and no people have been assigned. dp[00]=0, all other states start at infinity.§Mask=00,01,10,11;DP=+0,∞,∞,∞
Assign person 0§Choose job 0 for cost 4, or job 1 for cost 1. Set the corresponding bits.§Mask=00,01,10,11;DP=0,*4,*1,∞
From mask 01§Job 0 is already used. Assign person 1 to job 1 for cost 3, reaching mask 11 at cost 7.§Transition=01 → 11;Candidate=7;DP=0,4,1,*7
From mask 10§Job 1 is used. Assign person 1 to job 0 for cost 2, improving mask 11 to 3.§Transition=10 → 11;Candidate=+3;DP=0,4,1,+3
@25|SOS DP: sum over submasks|Given a[00]=1,a[01]=2,a[10]=3,a[11]=4, compute f[mask]=sum of original a[sub] over all submasks.
Initialize§Copy a into f. Each state currently includes only itself.§Mask=00,01,10,11;f=1,2,3,4
Process bit 0§For each mask with bit 0 set, add f[mask with bit 0 cleared]. Update 01 from 2 to 3 and 11 from 4 to 7.§Mask=00,01,10,11;f=1,*3,3,*7
Process bit 1§Update 10 using f[00], giving 4. Update 11 using f[01], giving 10. States now include every submask.§Mask=00,01,10,11;f=1,3,*4,*10
Read results§For mask 11, all four submasks contribute 1+2+3+4=10. For mask 10, only 00 and 10 contribute 4.§Mask=00,01,10,11;Final f=+1,+3,+4,+10
`;
