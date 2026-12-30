const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["../chunks/Dv-rFSsX.js","../chunks/Px9fJiXG.js","../chunks/BNltzqTl.js","../chunks/DGPp6gBX.js","../chunks/DKrb0hpb.js","../chunks/apaCrU8p.js","../chunks/DXCoGBcQ.js","../chunks/Cg6YeTcN.js","../chunks/BThuGdgQ.js","../chunks/DN34H8Xh.js","../chunks/BYANSWY-.js","../chunks/DTH1YUHA.js","../chunks/ByLADYRu.js","../chunks/DTmeCVzM.js"])))=>i.map(i=>d[i]);
import{_ as Ne}from"../chunks/Dp1pzeXC.js";import{b as En}from"../chunks/DGPp6gBX.js";import{e as cn}from"../chunks/BbZk3gR1.js";import{getBook as Jn,getPrevNext as Zn,sectionPath as ye,bookPath as An}from"../chunks/Dv-rFSsX.js";import{d as wn,a as g,f as x,c as kn}from"../chunks/DTmeCVzM.js";import{w as We,K as Sn,bd as Qn,G as et,I as Mn,J as Ke,t as _,at as nt,be as tt,P as In,Q as ot,ae as st,ba as it,b7 as at,aH as rt,bf as ct,bg as lt,p as gn,b as a,u as Ve,f as me,c as q,r as b,s as l,g as e,a as bn,i as N,bh as Rn,aA as mn,o as F,h as K,bi as dt,d as ut,$ as pt}from"../chunks/BNltzqTl.js";import{B as kt,d as hn,i as A,a as L,s as R,e as ln}from"../chunks/ByLADYRu.js";import{e as Be,i as Le}from"../chunks/D3Gvmn3d.js";import{h as mt}from"../chunks/XJhMF79h.js";import{a as Nn,s as On}from"../chunks/CJ45h1Qe.js";import{a as Fn,s as I,w as zt,b as dn}from"../chunks/Px9fJiXG.js";import{s as ie}from"../chunks/B8pga4Iy.js";import{s as Bn}from"../chunks/DrwhBsJm.js";import{b as $n,p as pn}from"../chunks/fphK6WqU.js";import{v as gt}from"../chunks/guPImO4f.js";import{V as bt}from"../chunks/BOns-p-B.js";import{s as ht}from"../chunks/kf7A_Nuf.js";import{g as yt}from"../chunks/BlVXNvb6.js";import{o as Gn}from"../chunks/DKrb0hpb.js";import{i as ft,s as qt}from"../chunks/Bs7-tPtO.js";const xt=Symbol("NaN");function Ye(p,i,s){We&&Sn();var n=new kt(p),c=!Qn();et(()=>{var r=i();r!==r&&(r=xt),c&&r!==null&&typeof r=="object"&&(r={}),n.ensure(r,s)})}function un(p,i,s=!1,n=!1,c=!1,r=!1){var k=p,m="";if(s){var h=p;We&&(k=Mn(Ke(h)))}_(()=>{var v=nt;if(m===(m=i()??"")){We&&Sn();return}if(s&&!We){v.nodes=null,h.innerHTML=m,m!==""&&wn(Ke(h),h.lastChild);return}if(v.nodes!==null&&(tt(v.nodes.start,v.nodes.end),v.nodes=null),m!==""){if(We){In.data;for(var u=Sn(),j=u;u!==null&&(u.nodeType!==ot||u.data!=="");)j=u,u=st(u);if(u===null)throw it(),at;wn(In,j),k=Mn(u);return}var T=n?ct:c?lt:void 0,O=rt(n?"svg":c?"math":"template",T);O.innerHTML=m;var E=n||c?O:O.content;if(wn(Ke(E),E.lastChild),n||c)for(;Ke(E);)k.before(Ke(E));else k.before(E)}})}const jt=()=>Ne(async()=>{const{books:p}=await import("../chunks/Dv-rFSsX.js");return{books:p}},__vite__mapDeps([0,1,2,3,4]),import.meta.url).then(({books:p})=>p.filter(i=>i.chapters).flatMap(i=>i.chapters.flatMap(s=>s.sections.map(n=>({book:i.id,chapter:s.key,slug:n.slug})))));async function vt({params:p,fetch:i}){const s=Jn(p.book);if(!s||!s.chapters)throw cn(404,"الكتاب غير موجود");const n=s.chapters.find(v=>v.key===p.chapter);if(!n)throw cn(404,"الفصل غير موجود");const c=n.sections.find(v=>v.slug===p.slug);if(!c)throw cn(404,"القسم غير موجود");const{prev:r,next:k}=Zn(p.book,p.chapter,p.slug),m=`${p.book}__${p.chapter}--${p.slug}.json`;let h;{const v=await i(`${En}/lesson-payload/${encodeURIComponent(m)}`);if(!v.ok)throw cn(v.status,"تعذّر تحميل بيانات الدرس");h=await v.json()}return{book:s,chapter:n,section:c,content:h,prev:r,next:k,sectionPath:ye}}const Io=Object.freeze(Object.defineProperty({__proto__:null,entries:jt,load:vt},Symbol.toStringTag,{value:"Module"})),wt=JSON.parse('{"/book/500-lines/blockcode/index/":"quizzes/500-lines-blockcode--index.json","/book/500-lines/ci/index/":"quizzes/500-lines-ci--index.json","/book/500-lines/cluster/index/":"quizzes/500-lines-cluster--index.json","/book/500-lines/contingent/index/":"quizzes/500-lines-contingent--index.json","/book/500-lines/crawler/index/":"quizzes/500-lines-crawler--index.json","/book/500-lines/dagoba/index/":"quizzes/500-lines-dagoba--index.json","/book/500-lines/data-store/index/":"quizzes/500-lines-data-store--index.json","/book/500-lines/event-web-framework/index/":"quizzes/500-lines-event-web-framework--index.json","/book/500-lines/flow-shop/index/":"quizzes/500-lines-flow-shop--index.json","/book/500-lines/functionalDB/index/":"quizzes/500-lines-functionalDB--index.json","/book/500-lines/image-filters/index/":"quizzes/500-lines-image-filters--index.json","/book/500-lines/interpreter/index/":"quizzes/500-lines-interpreter--index.json","/book/500-lines/introduction/index/":"quizzes/500-lines-introduction--index.json","/book/500-lines/modeller/index/":"quizzes/500-lines-modeller--index.json","/book/500-lines/objmodel/index/":"quizzes/500-lines-objmodel--index.json","/book/500-lines/ocr/index/":"quizzes/500-lines-ocr--index.json","/book/500-lines/pedometer/index/":"quizzes/500-lines-pedometer--index.json","/book/500-lines/same-origin-policy/index/":"quizzes/500-lines-same-origin-policy--index.json","/book/500-lines/sampler/index/":"quizzes/500-lines-sampler--index.json","/book/500-lines/spreadsheet/index/":"quizzes/500-lines-spreadsheet--index.json","/book/500-lines/static-analysis/index/":"quizzes/500-lines-static-analysis--index.json","/book/500-lines/template-engine/index/":"quizzes/500-lines-template-engine--index.json","/book/500-lines/web-server/index/":"quizzes/500-lines-web-server--index.json","/book/ahastack/ai-agents/index/":"quizzes/ahastack-ai-agents--index.json","/book/ahastack/alpine/index/":"quizzes/ahastack-alpine--index.json","/book/ahastack/astro/index/":"quizzes/ahastack-astro--index.json","/book/ahastack/compare-spa/index/":"quizzes/ahastack-compare-spa--index.json","/book/ahastack/compare-web-1/index/":"quizzes/ahastack-compare-web-1--index.json","/book/ahastack/conclusion/index/":"quizzes/ahastack-conclusion--index.json","/book/ahastack/example-alpine/index/":"quizzes/ahastack-example-alpine--index.json","/book/ahastack/example-contacts/index/":"quizzes/ahastack-example-contacts--index.json","/book/ahastack/example-first/index/":"quizzes/ahastack-example-first--index.json","/book/ahastack/faq-ajax/index/":"quizzes/ahastack-faq-ajax--index.json","/book/ahastack/faq-mobile/index/":"quizzes/ahastack-faq-mobile--index.json","/book/ahastack/faq-real-world/index/":"quizzes/ahastack-faq-real-world--index.json","/book/ahastack/faq-scale/index/":"quizzes/ahastack-faq-scale--index.json","/book/ahastack/faq-too-simple/index/":"quizzes/ahastack-faq-too-simple--index.json","/book/ahastack/faq-why-astro/index/":"quizzes/ahastack-faq-why-astro--index.json","/book/ahastack/faq-why/index/":"quizzes/ahastack-faq-why--index.json","/book/ahastack/how-we-got-here/index/":"quizzes/ahastack-how-we-got-here--index.json","/book/ahastack/html-first/index/":"quizzes/ahastack-html-first--index.json","/book/ahastack/htmx/index/":"quizzes/ahastack-htmx--index.json","/book/ahastack/other-resources/index/":"quizzes/ahastack-other-resources--index.json","/book/ahastack/overview/index/":"quizzes/ahastack-overview--index.json","/book/ahastack/similar-things/index/":"quizzes/ahastack-similar-things--index.json","/book/ahastack/simplicity/index/":"quizzes/ahastack-simplicity--index.json","/book/ahastack/whats-changed/index/":"quizzes/ahastack-whats-changed--index.json","/book/algorithms-unplugged/backmatter/index/":"quizzes/algorithms-unplugged-backmatter--index.json","/book/algorithms-unplugged/ch01_binary_search/index/":"quizzes/algorithms-unplugged-ch01_binary_search--index.json","/book/algorithms-unplugged/ch02_insertion_sort/index/":"quizzes/algorithms-unplugged-ch02_insertion_sort--index.json","/book/algorithms-unplugged/ch03_fast_sorting/index/":"quizzes/algorithms-unplugged-ch03_fast_sorting--index.json","/book/algorithms-unplugged/ch04_parallel_sorting/index/":"quizzes/algorithms-unplugged-ch04_parallel_sorting--index.json","/book/algorithms-unplugged/ch05_topological_sorting/index/":"quizzes/algorithms-unplugged-ch05_topological_sorting--index.json","/book/algorithms-unplugged/ch06_searching_texts/index/":"quizzes/algorithms-unplugged-ch06_searching_texts--index.json","/book/algorithms-unplugged/ch07_depth_first_search/index/":"quizzes/algorithms-unplugged-ch07_depth_first_search--index.json","/book/algorithms-unplugged/ch08_pledges_algorithm/index/":"quizzes/algorithms-unplugged-ch08_pledges_algorithm--index.json","/book/algorithms-unplugged/ch09_cycles_in_graphs/index/":"quizzes/algorithms-unplugged-ch09_cycles_in_graphs--index.json","/book/algorithms-unplugged/ch10_pagerank/index/":"quizzes/algorithms-unplugged-ch10_pagerank--index.json","/book/algorithms-unplugged/ch11_long_integer_multiplication/index/":"quizzes/algorithms-unplugged-ch11_long_integer_multiplication--index.json","/book/algorithms-unplugged/ch12_euclidean_algorithm/index/":"quizzes/algorithms-unplugged-ch12_euclidean_algorithm--index.json","/book/algorithms-unplugged/ch13_sieve_of_eratosthenes/index/":"quizzes/algorithms-unplugged-ch13_sieve_of_eratosthenes--index.json","/book/algorithms-unplugged/ch14_one_way_functions/index/":"quizzes/algorithms-unplugged-ch14_one_way_functions--index.json","/book/algorithms-unplugged/ch15_one_time_pad/index/":"quizzes/algorithms-unplugged-ch15_one_time_pad--index.json","/book/algorithms-unplugged/ch16_public_key_cryptography/index/":"quizzes/algorithms-unplugged-ch16_public_key_cryptography--index.json","/book/algorithms-unplugged/ch17_share_a_secret/index/":"quizzes/algorithms-unplugged-ch17_share_a_secret--index.json","/book/algorithms-unplugged/ch18_poker_by_email/index/":"quizzes/algorithms-unplugged-ch18_poker_by_email--index.json","/book/algorithms-unplugged/ch19_fingerprinting/index/":"quizzes/algorithms-unplugged-ch19_fingerprinting--index.json","/book/algorithms-unplugged/ch20_hashing/index/":"quizzes/algorithms-unplugged-ch20_hashing--index.json","/book/algorithms-unplugged/ch21_codes/index/":"quizzes/algorithms-unplugged-ch21_codes--index.json","/book/algorithms-unplugged/ch22_broadcasting/index/":"quizzes/algorithms-unplugged-ch22_broadcasting--index.json","/book/algorithms-unplugged/ch23_numbers_into_words/index/":"quizzes/algorithms-unplugged-ch23_numbers_into_words--index.json","/book/algorithms-unplugged/ch24_majority/index/":"quizzes/algorithms-unplugged-ch24_majority--index.json","/book/algorithms-unplugged/ch25_random_numbers/index/":"quizzes/algorithms-unplugged-ch25_random_numbers--index.json","/book/algorithms-unplugged/ch26_matchstick_game/index/":"quizzes/algorithms-unplugged-ch26_matchstick_game--index.json","/book/algorithms-unplugged/ch27_scheduling_tournaments/index/":"quizzes/algorithms-unplugged-ch27_scheduling_tournaments--index.json","/book/algorithms-unplugged/ch28_eulerian_circuits/index/":"quizzes/algorithms-unplugged-ch28_eulerian_circuits--index.json","/book/algorithms-unplugged/ch29_high_speed_circles/index/":"quizzes/algorithms-unplugged-ch29_high_speed_circles--index.json","/book/algorithms-unplugged/ch30_gauss_seidel/index/":"quizzes/algorithms-unplugged-ch30_gauss_seidel--index.json","/book/algorithms-unplugged/ch31_dynamic_programming/index/":"quizzes/algorithms-unplugged-ch31_dynamic_programming--index.json","/book/algorithms-unplugged/ch32_shortest_paths/index/":"quizzes/algorithms-unplugged-ch32_shortest_paths--index.json","/book/algorithms-unplugged/ch33_minimum_spanning_trees/index/":"quizzes/algorithms-unplugged-ch33_minimum_spanning_trees--index.json","/book/algorithms-unplugged/ch34_maximum_flows/index/":"quizzes/algorithms-unplugged-ch34_maximum_flows--index.json","/book/algorithms-unplugged/ch35_marriage_broker/index/":"quizzes/algorithms-unplugged-ch35_marriage_broker--index.json","/book/algorithms-unplugged/ch36_smallest_circle/index/":"quizzes/algorithms-unplugged-ch36_smallest_circle--index.json","/book/algorithms-unplugged/ch37_online_algorithms/index/":"quizzes/algorithms-unplugged-ch37_online_algorithms--index.json","/book/algorithms-unplugged/ch38_bin_packing/index/":"quizzes/algorithms-unplugged-ch38_bin_packing--index.json","/book/algorithms-unplugged/ch39_knapsack/index/":"quizzes/algorithms-unplugged-ch39_knapsack--index.json","/book/algorithms-unplugged/ch40_travelling_salesman/index/":"quizzes/algorithms-unplugged-ch40_travelling_salesman--index.json","/book/algorithms-unplugged/ch41_simulated_annealing/index/":"quizzes/algorithms-unplugged-ch41_simulated_annealing--index.json","/book/algorithms-unplugged/frontmatter/index/":"quizzes/algorithms-unplugged-frontmatter--index.json","/book/algorithms-unplugged/part1/index/":"quizzes/algorithms-unplugged-part1--index.json","/book/algorithms-unplugged/part2/index/":"quizzes/algorithms-unplugged-part2--index.json","/book/algorithms-unplugged/part3/index/":"quizzes/algorithms-unplugged-part3--index.json","/book/algorithms-unplugged/part4/index/":"quizzes/algorithms-unplugged-part4--index.json","/book/algorithms-unplugged/preface/index/":"quizzes/algorithms-unplugged-preface--index.json","/book/aosabook/v1-asterisk/index/":"quizzes/aosabook-v1-asterisk--index.json","/book/aosabook/v1-audacity/index/":"quizzes/aosabook-v1-audacity--index.json","/book/aosabook/v1-bash/index/":"quizzes/aosabook-v1-bash--index.json","/book/aosabook/v1-bdb/index/":"quizzes/aosabook-v1-bdb--index.json","/book/aosabook/v1-cmake/index/":"quizzes/aosabook-v1-cmake--index.json","/book/aosabook/v1-eclipse/index/":"quizzes/aosabook-v1-eclipse--index.json","/book/aosabook/v1-graphite/index/":"quizzes/aosabook-v1-graphite--index.json","/book/aosabook/v1-hdfs/index/":"quizzes/aosabook-v1-hdfs--index.json","/book/aosabook/v1-integration/index/":"quizzes/aosabook-v1-integration--index.json","/book/aosabook/v1-intro1/index/":"quizzes/aosabook-v1-intro1--index.json","/book/aosabook/v1-jitsi/index/":"quizzes/aosabook-v1-jitsi--index.json","/book/aosabook/v1-llvm/index/":"quizzes/aosabook-v1-llvm--index.json","/book/aosabook/v1-mercurial/index/":"quizzes/aosabook-v1-mercurial--index.json","/book/aosabook/v1-nosql/index/":"quizzes/aosabook-v1-nosql--index.json","/book/aosabook/v1-packaging/index/":"quizzes/aosabook-v1-packaging--index.json","/book/aosabook/v1-riak/index/":"quizzes/aosabook-v1-riak--index.json","/book/aosabook/v1-selenium/index/":"quizzes/aosabook-v1-selenium--index.json","/book/aosabook/v1-sendmail/index/":"quizzes/aosabook-v1-sendmail--index.json","/book/aosabook/v1-snowflock/index/":"quizzes/aosabook-v1-snowflock--index.json","/book/aosabook/v1-socialcalc/index/":"quizzes/aosabook-v1-socialcalc--index.json","/book/aosabook/v1-telepathy/index/":"quizzes/aosabook-v1-telepathy--index.json","/book/aosabook/v1-thousandparsec/index/":"quizzes/aosabook-v1-thousandparsec--index.json","/book/aosabook/v1-violet/index/":"quizzes/aosabook-v1-violet--index.json","/book/aosabook/v1-vistrails/index/":"quizzes/aosabook-v1-vistrails--index.json","/book/aosabook/v1-vtk/index/":"quizzes/aosabook-v1-vtk--index.json","/book/aosabook/v1-wesnoth/index/":"quizzes/aosabook-v1-wesnoth--index.json","/book/aosabook/v2-distsys/index/":"quizzes/aosabook-v2-distsys--index.json","/book/aosabook/v2-ffreleng/index/":"quizzes/aosabook-v2-ffreleng--index.json","/book/aosabook/v2-freertos/index/":"quizzes/aosabook-v2-freertos--index.json","/book/aosabook/v2-gdb/index/":"quizzes/aosabook-v2-gdb--index.json","/book/aosabook/v2-ghc/index/":"quizzes/aosabook-v2-ghc--index.json","/book/aosabook/v2-git/index/":"quizzes/aosabook-v2-git--index.json","/book/aosabook/v2-gpsd/index/":"quizzes/aosabook-v2-gpsd--index.json","/book/aosabook/v2-intro2/index/":"quizzes/aosabook-v2-intro2--index.json","/book/aosabook/v2-ironlang/index/":"quizzes/aosabook-v2-ironlang--index.json","/book/aosabook/v2-itk/index/":"quizzes/aosabook-v2-itk--index.json","/book/aosabook/v2-mailman/index/":"quizzes/aosabook-v2-mailman--index.json","/book/aosabook/v2-matplotlib/index/":"quizzes/aosabook-v2-matplotlib--index.json","/book/aosabook/v2-mediawiki/index/":"quizzes/aosabook-v2-mediawiki--index.json","/book/aosabook/v2-moodle/index/":"quizzes/aosabook-v2-moodle--index.json","/book/aosabook/v2-nginx/index/":"quizzes/aosabook-v2-nginx--index.json","/book/aosabook/v2-openmpi/index/":"quizzes/aosabook-v2-openmpi--index.json","/book/aosabook/v2-oscar/index/":"quizzes/aosabook-v2-oscar--index.json","/book/aosabook/v2-pjs/index/":"quizzes/aosabook-v2-pjs--index.json","/book/aosabook/v2-puppet/index/":"quizzes/aosabook-v2-puppet--index.json","/book/aosabook/v2-pypy/index/":"quizzes/aosabook-v2-pypy--index.json","/book/aosabook/v2-sqlalchemy/index/":"quizzes/aosabook-v2-sqlalchemy--index.json","/book/aosabook/v2-twisted/index/":"quizzes/aosabook-v2-twisted--index.json","/book/aosabook/v2-yesod/index/":"quizzes/aosabook-v2-yesod--index.json","/book/aosabook/v2-yocto/index/":"quizzes/aosabook-v2-yocto--index.json","/book/aosabook/v2-zeromq/index/":"quizzes/aosabook-v2-zeromq--index.json","/book/backend-first-principles/auth/index/":"quizzes/backend-first-principles-auth--index.json","/book/backend-first-principles/auth/oauth/":"quizzes/backend-first-principles-auth--oauth.json","/book/backend-first-principles/auth/sessions-and-jwt/":"quizzes/backend-first-principles-auth--sessions-and-jwt.json","/book/backend-first-principles/auth/stateful-and-stateless/":"quizzes/backend-first-principles-auth--stateful-and-stateless.json","/book/backend-first-principles/benefits/index/":"quizzes/backend-first-principles-benefits--index.json","/book/backend-first-principles/caching/index/":"quizzes/backend-first-principles-caching--index.json","/book/backend-first-principles/caching/invalidation-and-tradeoffs/":"quizzes/backend-first-principles-caching--invalidation-and-tradeoffs.json","/book/backend-first-principles/caching/key-value-and-rate-limiting/":"quizzes/backend-first-principles-caching--key-value-and-rate-limiting.json","/book/backend-first-principles/caching/where-caches-live/":"quizzes/backend-first-principles-caching--where-caches-live.json","/book/backend-first-principles/concurrency/async-await/":"quizzes/backend-first-principles-concurrency--async-await.json","/book/backend-first-principles/concurrency/event-loops/":"quizzes/backend-first-principles-concurrency--event-loops.json","/book/backend-first-principles/concurrency/green-threads/":"quizzes/backend-first-principles-concurrency--green-threads.json","/book/backend-first-principles/concurrency/index/":"quizzes/backend-first-principles-concurrency--index.json","/book/backend-first-principles/concurrency/race-conditions/":"quizzes/backend-first-principles-concurrency--race-conditions.json","/book/backend-first-principles/concurrency/threads/":"quizzes/backend-first-principles-concurrency--threads.json","/book/backend-first-principles/configuration/files-formats-and-precedence/":"quizzes/backend-first-principles-configuration--files-formats-and-precedence.json","/book/backend-first-principles/configuration/flags-rules-and-regions/":"quizzes/backend-first-principles-configuration--flags-rules-and-regions.json","/book/backend-first-principles/configuration/index/":"quizzes/backend-first-principles-configuration--index.json","/book/backend-first-principles/configuration/secrets-and-encryption/":"quizzes/backend-first-principles-configuration--secrets-and-encryption.json","/book/backend-first-principles/databases/data-modeling/":"quizzes/backend-first-principles-databases--data-modeling.json","/book/backend-first-principles/databases/index/":"quizzes/backend-first-principles-databases--index.json","/book/backend-first-principles/databases/indexes-and-performance/":"quizzes/backend-first-principles-databases--indexes-and-performance.json","/book/backend-first-principles/databases/joins/":"quizzes/backend-first-principles-databases--joins.json","/book/backend-first-principles/databases/postgres-and-types/":"quizzes/backend-first-principles-databases--postgres-and-types.json","/book/backend-first-principles/databases/relations-and-integrity/":"quizzes/backend-first-principles-databases--relations-and-integrity.json","/book/backend-first-principles/databases/schema-and-constraints/":"quizzes/backend-first-principles-databases--schema-and-constraints.json","/book/backend-first-principles/databases/transactions/":"quizzes/backend-first-principles-databases--transactions.json","/book/backend-first-principles/databases/transactions-and-queries/":"quizzes/backend-first-principles-databases--transactions-and-queries.json","/book/backend-first-principles/devops/containers-and-images/":"quizzes/backend-first-principles-devops--containers-and-images.json","/book/backend-first-principles/devops/continuous-integration/":"quizzes/backend-first-principles-devops--continuous-integration.json","/book/backend-first-principles/devops/deployment-strategies/":"quizzes/backend-first-principles-devops--deployment-strategies.json","/book/backend-first-principles/devops/index/":"quizzes/backend-first-principles-devops--index.json","/book/backend-first-principles/devops/infrastructure-and-backups/":"quizzes/backend-first-principles-devops--infrastructure-and-backups.json","/book/backend-first-principles/devops/orchestration/":"quizzes/backend-first-principles-devops--orchestration.json","/book/backend-first-principles/error-handling/index/":"quizzes/backend-first-principles-error-handling--index.json","/book/backend-first-principles/error-handling/preventing-and-detecting/":"quizzes/backend-first-principles-error-handling--preventing-and-detecting.json","/book/backend-first-principles/error-handling/propagating-and-classifying/":"quizzes/backend-first-principles-error-handling--propagating-and-classifying.json","/book/backend-first-principles/error-handling/responding-and-mapping/":"quizzes/backend-first-principles-error-handling--responding-and-mapping.json","/book/backend-first-principles/graceful-shutdown/cleanup-and-timeouts/":"quizzes/backend-first-principles-graceful-shutdown--cleanup-and-timeouts.json","/book/backend-first-principles/graceful-shutdown/draining/":"quizzes/backend-first-principles-graceful-shutdown--draining.json","/book/backend-first-principles/graceful-shutdown/index/":"quizzes/backend-first-principles-graceful-shutdown--index.json","/book/backend-first-principles/graceful-shutdown/signals/":"quizzes/backend-first-principles-graceful-shutdown--signals.json","/book/backend-first-principles/http/caching-and-the-wire/":"quizzes/backend-first-principles-http--caching-and-the-wire.json","/book/backend-first-principles/http/cors/":"quizzes/backend-first-principles-http--cors.json","/book/backend-first-principles/http/headers-and-methods/":"quizzes/backend-first-principles-http--headers-and-methods.json","/book/backend-first-principles/http/index/":"quizzes/backend-first-principles-http--index.json","/book/backend-first-principles/http/status-codes/":"quizzes/backend-first-principles-http--status-codes.json","/book/backend-first-principles/layers/index/":"quizzes/backend-first-principles-layers--index.json","/book/backend-first-principles/layers/middlewares/":"quizzes/backend-first-principles-layers--middlewares.json","/book/backend-first-principles/layers/request-context/":"quizzes/backend-first-principles-layers--request-context.json","/book/backend-first-principles/object-storage-part-2/browser-uploads/":"quizzes/backend-first-principles-object-storage-part-2--browser-uploads.json","/book/backend-first-principles/object-storage-part-2/cost-and-recap/":"quizzes/backend-first-principles-object-storage-part-2--cost-and-recap.json","/book/backend-first-principles/object-storage-part-2/downloads-and-cdn/":"quizzes/backend-first-principles-object-storage-part-2--downloads-and-cdn.json","/book/backend-first-principles/object-storage-part-2/index/":"quizzes/backend-first-principles-object-storage-part-2--index.json","/book/backend-first-principles/object-storage-part-2/ranges-and-streaming/":"quizzes/backend-first-principles-object-storage-part-2--ranges-and-streaming.json","/book/backend-first-principles/object-storage/conditional-writes/":"quizzes/backend-first-principles-object-storage--conditional-writes.json","/book/backend-first-principles/object-storage/consistency-and-durability/":"quizzes/backend-first-principles-object-storage--consistency-and-durability.json","/book/backend-first-principles/object-storage/index/":"quizzes/backend-first-principles-object-storage--index.json","/book/backend-first-principles/object-storage/keys-and-prefixes/":"quizzes/backend-first-principles-object-storage--keys-and-prefixes.json","/book/backend-first-principles/object-storage/presigned-uploads/":"quizzes/backend-first-principles-object-storage--presigned-uploads.json","/book/backend-first-principles/object-storage/storage-types/":"quizzes/backend-first-principles-object-storage--storage-types.json","/book/backend-first-principles/observability/index/":"quizzes/backend-first-principles-observability--index.json","/book/backend-first-principles/observability/levels-and-context/":"quizzes/backend-first-principles-observability--levels-and-context.json","/book/backend-first-principles/observability/monitoring-and-alerting/":"quizzes/backend-first-principles-observability--monitoring-and-alerting.json","/book/backend-first-principles/observability/structured-logging/":"quizzes/backend-first-principles-observability--structured-logging.json","/book/backend-first-principles/openapi/code-first-vs-design-first/":"quizzes/backend-first-principles-openapi--code-first-vs-design-first.json","/book/backend-first-principles/openapi/contract-in-ci/":"quizzes/backend-first-principles-openapi--contract-in-ci.json","/book/backend-first-principles/openapi/index/":"quizzes/backend-first-principles-openapi--index.json","/book/backend-first-principles/openapi/schema-basics/":"quizzes/backend-first-principles-openapi--schema-basics.json","/book/backend-first-principles/openapi/versioning-and-evolution/":"quizzes/backend-first-principles-openapi--versioning-and-evolution.json","/book/backend-first-principles/path/index/":"quizzes/backend-first-principles-path--index.json","/book/backend-first-principles/real-time/connection-limits/":"quizzes/backend-first-principles-real-time--connection-limits.json","/book/backend-first-principles/real-time/fanout-and-reconnect/":"quizzes/backend-first-principles-real-time--fanout-and-reconnect.json","/book/backend-first-principles/real-time/index/":"quizzes/backend-first-principles-real-time--index.json","/book/backend-first-principles/real-time/server-sent-events/":"quizzes/backend-first-principles-real-time--server-sent-events.json","/book/backend-first-principles/real-time/websocket-handshake/":"quizzes/backend-first-principles-real-time--websocket-handshake.json","/book/backend-first-principles/rest-design/building-endpoints/":"quizzes/backend-first-principles-rest-design--building-endpoints.json","/book/backend-first-principles/rest-design/design-first/":"quizzes/backend-first-principles-rest-design--design-first.json","/book/backend-first-principles/rest-design/index/":"quizzes/backend-first-principles-rest-design--index.json","/book/backend-first-principles/rest-design/naming-and-docs/":"quizzes/backend-first-principles-rest-design--naming-and-docs.json","/book/backend-first-principles/rest-design/pagination-and-filtering/":"quizzes/backend-first-principles-rest-design--pagination-and-filtering.json","/book/backend-first-principles/rest-design/resources-and-paths/":"quizzes/backend-first-principles-rest-design--resources-and-paths.json","/book/backend-first-principles/roadmap/index/":"quizzes/backend-first-principles-roadmap--index.json","/book/backend-first-principles/roadmap/request-lifecycle/":"quizzes/backend-first-principles-roadmap--request-lifecycle.json","/book/backend-first-principles/roadmap/running-in-production/":"quizzes/backend-first-principles-roadmap--running-in-production.json","/book/backend-first-principles/routing/index/":"quizzes/backend-first-principles-routing--index.json","/book/backend-first-principles/routing/query-and-nesting/":"quizzes/backend-first-principles-routing--query-and-nesting.json","/book/backend-first-principles/routing/versioning/":"quizzes/backend-first-principles-routing--versioning.json","/book/backend-first-principles/scaling-part-2/async-and-services/":"quizzes/backend-first-principles-scaling-part-2--async-and-services.json","/book/backend-first-principles/scaling-part-2/autoscaling-and-serverless/":"quizzes/backend-first-principles-scaling-part-2--autoscaling-and-serverless.json","/book/backend-first-principles/scaling-part-2/database-scaling/":"quizzes/backend-first-principles-scaling-part-2--database-scaling.json","/book/backend-first-principles/scaling-part-2/index/":"quizzes/backend-first-principles-scaling-part-2--index.json","/book/backend-first-principles/scaling-part-2/latency-and-cdn/":"quizzes/backend-first-principles-scaling-part-2--latency-and-cdn.json","/book/backend-first-principles/scaling-part-2/load-balancing/":"quizzes/backend-first-principles-scaling-part-2--load-balancing.json","/book/backend-first-principles/scaling/caching-and-spikes/":"quizzes/backend-first-principles-scaling--caching-and-spikes.json","/book/backend-first-principles/scaling/database-first/":"quizzes/backend-first-principles-scaling--database-first.json","/book/backend-first-principles/scaling/index/":"quizzes/backend-first-principles-scaling--index.json","/book/backend-first-principles/scaling/measuring/":"quizzes/backend-first-principles-scaling--measuring.json","/book/backend-first-principles/search/index/":"quizzes/backend-first-principles-search--index.json","/book/backend-first-principles/search/indexing-and-querying/":"quizzes/backend-first-principles-search--indexing-and-querying.json","/book/backend-first-principles/security/authorization/":"quizzes/backend-first-principles-security--authorization.json","/book/backend-first-principles/security/browser-and-config/":"quizzes/backend-first-principles-security--browser-and-config.json","/book/backend-first-principles/security/index/":"quizzes/backend-first-principles-security--index.json","/book/backend-first-principles/security/injection/":"quizzes/backend-first-principles-security--injection.json","/book/backend-first-principles/security/passwords/":"quizzes/backend-first-principles-security--passwords.json","/book/backend-first-principles/security/sessions-and-tokens/":"quizzes/backend-first-principles-security--sessions-and-tokens.json","/book/backend-first-principles/serialization/formats/":"quizzes/backend-first-principles-serialization--formats.json","/book/backend-first-principles/serialization/index/":"quizzes/backend-first-principles-serialization--index.json","/book/backend-first-principles/serialization/on-the-wire/":"quizzes/backend-first-principles-serialization--on-the-wire.json","/book/backend-first-principles/task-queues/idempotency-and-retries/":"quizzes/backend-first-principles-task-queues--idempotency-and-retries.json","/book/backend-first-principles/task-queues/index/":"quizzes/backend-first-principles-task-queues--index.json","/book/backend-first-principles/task-queues/producer-and-consumer/":"quizzes/backend-first-principles-task-queues--producer-and-consumer.json","/book/backend-first-principles/task-queues/scaling-and-failure/":"quizzes/backend-first-principles-task-queues--scaling-and-failure.json","/book/backend-first-principles/testing/coverage-and-mutation/":"quizzes/backend-first-principles-testing--coverage-and-mutation.json","/book/backend-first-principles/testing/fakes-and-mocks/":"quizzes/backend-first-principles-testing--fakes-and-mocks.json","/book/backend-first-principles/testing/index/":"quizzes/backend-first-principles-testing--index.json","/book/backend-first-principles/testing/injection-db-and-time/":"quizzes/backend-first-principles-testing--injection-db-and-time.json","/book/backend-first-principles/testing/tdd/":"quizzes/backend-first-principles-testing--tdd.json","/book/backend-first-principles/testing/unit-and-integration/":"quizzes/backend-first-principles-testing--unit-and-integration.json","/book/backend-first-principles/twelve-factor/build-release-run/":"quizzes/backend-first-principles-twelve-factor--build-release-run.json","/book/backend-first-principles/twelve-factor/codebase-and-dependencies/":"quizzes/backend-first-principles-twelve-factor--codebase-and-dependencies.json","/book/backend-first-principles/twelve-factor/concurrency-and-disposability/":"quizzes/backend-first-principles-twelve-factor--concurrency-and-disposability.json","/book/backend-first-principles/twelve-factor/config-and-backing-services/":"quizzes/backend-first-principles-twelve-factor--config-and-backing-services.json","/book/backend-first-principles/twelve-factor/index/":"quizzes/backend-first-principles-twelve-factor--index.json","/book/backend-first-principles/twelve-factor/logs-and-admin/":"quizzes/backend-first-principles-twelve-factor--logs-and-admin.json","/book/backend-first-principles/validation/client-vs-server/":"quizzes/backend-first-principles-validation--client-vs-server.json","/book/backend-first-principles/validation/index/":"quizzes/backend-first-principles-validation--index.json","/book/backend-first-principles/validation/kinds/":"quizzes/backend-first-principles-validation--kinds.json","/book/backend-first-principles/validation/transformation/":"quizzes/backend-first-principles-validation--transformation.json","/book/backend-first-principles/webhooks/delivery-and-verification/":"quizzes/backend-first-principles-webhooks--delivery-and-verification.json","/book/backend-first-principles/webhooks/idempotency-and-replay/":"quizzes/backend-first-principles-webhooks--idempotency-and-replay.json","/book/backend-first-principles/webhooks/index/":"quizzes/backend-first-principles-webhooks--index.json","/book/backend-first-principles/webhooks/operating-webhooks/":"quizzes/backend-first-principles-webhooks--operating-webhooks.json","/book/backend-first-principles/webhooks/queueing-and-failures/":"quizzes/backend-first-principles-webhooks--queueing-and-failures.json","/book/backend-first-principles/what-is-backend/index/":"quizzes/backend-first-principles-what-is-backend--index.json","/book/backend-first-principles/what-is-backend/why-frontends-need-one/":"quizzes/backend-first-principles-what-is-backend--why-frontends-need-one.json","/book/better-auth/concepts/cli/":"quizzes/better-auth-concepts--cli.json","/book/better-auth/concepts/client/":"quizzes/better-auth-concepts--client.json","/book/better-auth/concepts/cookies/":"quizzes/better-auth-concepts--cookies.json","/book/better-auth/concepts/database/":"quizzes/better-auth-concepts--database.json","/book/better-auth/concepts/email/":"quizzes/better-auth-concepts--email.json","/book/better-auth/concepts/hooks/":"quizzes/better-auth-concepts--hooks.json","/book/better-auth/concepts/index/":"quizzes/better-auth-concepts--index.json","/book/better-auth/concepts/oauth/":"quizzes/better-auth-concepts--oauth.json","/book/better-auth/concepts/plugins/":"quizzes/better-auth-concepts--plugins.json","/book/better-auth/concepts/rate-limit/":"quizzes/better-auth-concepts--rate-limit.json","/book/better-auth/concepts/session-management/":"quizzes/better-auth-concepts--session-management.json","/book/better-auth/concepts/typescript/":"quizzes/better-auth-concepts--typescript.json","/book/better-auth/concepts/users-accounts/":"quizzes/better-auth-concepts--users-accounts.json","/book/better-auth/getting-started/basic-usage/":"quizzes/better-auth-getting-started--basic-usage.json","/book/better-auth/getting-started/comparison/":"quizzes/better-auth-getting-started--comparison.json","/book/better-auth/getting-started/index/":"quizzes/better-auth-getting-started--index.json","/book/better-auth/getting-started/installation/":"quizzes/better-auth-getting-started--installation.json","/book/crafting-interpreters/a-bytecode-virtual-machine/index/":"quizzes/crafting-interpreters-a-bytecode-virtual-machine--index.json","/book/crafting-interpreters/a-map-of-the-territory/index/":"quizzes/crafting-interpreters-a-map-of-the-territory--index.json","/book/crafting-interpreters/a-tree-walk-interpreter/index/":"quizzes/crafting-interpreters-a-tree-walk-interpreter--index.json","/book/crafting-interpreters/a-virtual-machine/index/":"quizzes/crafting-interpreters-a-virtual-machine--index.json","/book/crafting-interpreters/appendix-i/index/":"quizzes/crafting-interpreters-appendix-i--index.json","/book/crafting-interpreters/appendix-ii/index/":"quizzes/crafting-interpreters-appendix-ii--index.json","/book/crafting-interpreters/calls-and-functions/index/":"quizzes/crafting-interpreters-calls-and-functions--index.json","/book/crafting-interpreters/chunks-of-bytecode/index/":"quizzes/crafting-interpreters-chunks-of-bytecode--index.json","/book/crafting-interpreters/classes-and-instances/index/":"quizzes/crafting-interpreters-classes-and-instances--index.json","/book/crafting-interpreters/classes/index/":"quizzes/crafting-interpreters-classes--index.json","/book/crafting-interpreters/closures/index/":"quizzes/crafting-interpreters-closures--index.json","/book/crafting-interpreters/compiling-expressions/index/":"quizzes/crafting-interpreters-compiling-expressions--index.json","/book/crafting-interpreters/control-flow/index/":"quizzes/crafting-interpreters-control-flow--index.json","/book/crafting-interpreters/evaluating-expressions/index/":"quizzes/crafting-interpreters-evaluating-expressions--index.json","/book/crafting-interpreters/functions/index/":"quizzes/crafting-interpreters-functions--index.json","/book/crafting-interpreters/garbage-collection/index/":"quizzes/crafting-interpreters-garbage-collection--index.json","/book/crafting-interpreters/global-variables/index/":"quizzes/crafting-interpreters-global-variables--index.json","/book/crafting-interpreters/hash-tables/index/":"quizzes/crafting-interpreters-hash-tables--index.json","/book/crafting-interpreters/inheritance/index/":"quizzes/crafting-interpreters-inheritance--index.json","/book/crafting-interpreters/introduction/index/":"quizzes/crafting-interpreters-introduction--index.json","/book/crafting-interpreters/jumping-back-and-forth/index/":"quizzes/crafting-interpreters-jumping-back-and-forth--index.json","/book/crafting-interpreters/local-variables/index/":"quizzes/crafting-interpreters-local-variables--index.json","/book/crafting-interpreters/methods-and-initializers/index/":"quizzes/crafting-interpreters-methods-and-initializers--index.json","/book/crafting-interpreters/optimization/index/":"quizzes/crafting-interpreters-optimization--index.json","/book/crafting-interpreters/parsing-expressions/index/":"quizzes/crafting-interpreters-parsing-expressions--index.json","/book/crafting-interpreters/representing-code/index/":"quizzes/crafting-interpreters-representing-code--index.json","/book/crafting-interpreters/resolving-and-binding/index/":"quizzes/crafting-interpreters-resolving-and-binding--index.json","/book/crafting-interpreters/scanning-on-demand/index/":"quizzes/crafting-interpreters-scanning-on-demand--index.json","/book/crafting-interpreters/scanning/index/":"quizzes/crafting-interpreters-scanning--index.json","/book/crafting-interpreters/statements-and-state/index/":"quizzes/crafting-interpreters-statements-and-state--index.json","/book/crafting-interpreters/strings/index/":"quizzes/crafting-interpreters-strings--index.json","/book/crafting-interpreters/superclasses/index/":"quizzes/crafting-interpreters-superclasses--index.json","/book/crafting-interpreters/the-lox-language/index/":"quizzes/crafting-interpreters-the-lox-language--index.json","/book/crafting-interpreters/types-of-values/index/":"quizzes/crafting-interpreters-types-of-values--index.json","/book/crafting-interpreters/welcome/index/":"quizzes/crafting-interpreters-welcome--index.json","/book/crypto-101/appendices/index/":"quizzes/crypto-101-appendices--index.json","/book/crypto-101/block-ciphers/index/":"quizzes/crypto-101-block-ciphers--index.json","/book/crypto-101/exclusive-or/index/":"quizzes/crypto-101-exclusive-or--index.json","/book/crypto-101/foreword/index/":"quizzes/crypto-101-foreword--index.json","/book/crypto-101/glossary/index/":"quizzes/crypto-101-glossary--index.json","/book/crypto-101/hash-functions/index/":"quizzes/crypto-101-hash-functions--index.json","/book/crypto-101/key-derivation-functions/index/":"quizzes/crypto-101-key-derivation-functions--index.json","/book/crypto-101/key-exchange/index/":"quizzes/crypto-101-key-exchange--index.json","/book/crypto-101/message-authentication-codes/index/":"quizzes/crypto-101-message-authentication-codes--index.json","/book/crypto-101/off-the-record-messaging/index/":"quizzes/crypto-101-off-the-record-messaging--index.json","/book/crypto-101/openpgp-and-gpg/index/":"quizzes/crypto-101-openpgp-and-gpg--index.json","/book/crypto-101/public-key-encryption/index/":"quizzes/crypto-101-public-key-encryption--index.json","/book/crypto-101/random-number-generators/index/":"quizzes/crypto-101-random-number-generators--index.json","/book/crypto-101/signature-algorithms/index/":"quizzes/crypto-101-signature-algorithms--index.json","/book/crypto-101/ssl-and-tls/index/":"quizzes/crypto-101-ssl-and-tls--index.json","/book/crypto-101/stream-ciphers/index/":"quizzes/crypto-101-stream-ciphers--index.json","/book/crypto-101/building-blocks/index/":"quizzes/crypto-101-building-blocks--index.json","/book/crypto-101/complete-cryptosystems/index/":"quizzes/crypto-101-complete-cryptosystems--index.json","/book/cryptopals/set-1/index/":"quizzes/cryptopals-set-1--index.json","/book/cryptopals/set-2/index/":"quizzes/cryptopals-set-2--index.json","/book/cryptopals/set-3/index/":"quizzes/cryptopals-set-3--index.json","/book/cryptopals/set-4/index/":"quizzes/cryptopals-set-4--index.json","/book/cryptopals/set-5/index/":"quizzes/cryptopals-set-5--index.json","/book/cryptopals/set-6/index/":"quizzes/cryptopals-set-6--index.json","/book/cryptopals/set-7/index/":"quizzes/cryptopals-set-7--index.json","/book/cryptopals/set-8/index/":"quizzes/cryptopals-set-8--index.json","/book/database-foundations/model-conceptueel-oefeningen/index/":"quizzes/database-foundations-model-conceptueel-oefeningen--index.json","/book/database-foundations/model-conceptueel/index/":"quizzes/database-foundations-model-conceptueel--index.json","/book/database-foundations/model-data/index/":"quizzes/database-foundations-model-data--index.json","/book/database-foundations/model-drawio/index/":"quizzes/database-foundations-model-drawio--index.json","/book/database-foundations/model-fysiek/index/":"quizzes/database-foundations-model-fysiek--index.json","/book/database-foundations/model-logisch-oefeningen/index/":"quizzes/database-foundations-model-logisch-oefeningen--index.json","/book/database-foundations/model-logisch/index/":"quizzes/database-foundations-model-logisch--index.json","/book/database-foundations/model-vraag-naar-data/index/":"quizzes/database-foundations-model-vraag-naar-data--index.json","/book/database-foundations/sql-csv/index/":"quizzes/database-foundations-sql-csv--index.json","/book/database-foundations/sql-dbschema/index/":"quizzes/database-foundations-sql-dbschema--index.json","/book/database-foundations/sql-eenopveel/index/":"quizzes/database-foundations-sql-eenopveel--index.json","/book/database-foundations/sql-groupby-having/index/":"quizzes/database-foundations-sql-groupby-having--index.json","/book/database-foundations/sql-innerjoin/index/":"quizzes/database-foundations-sql-innerjoin--index.json","/book/database-foundations/sql-intro/index/":"quizzes/database-foundations-sql-intro--index.json","/book/database-foundations/sql-kookclub/index/":"quizzes/database-foundations-sql-kookclub--index.json","/book/database-foundations/sql-limit/index/":"quizzes/database-foundations-sql-limit--index.json","/book/database-foundations/sql-orderby/index/":"quizzes/database-foundations-sql-orderby--index.json","/book/database-foundations/sql-outerjoin/index/":"quizzes/database-foundations-sql-outerjoin--index.json","/book/database-foundations/sql-pgadmin/index/":"quizzes/database-foundations-sql-pgadmin--index.json","/book/database-foundations/sql-privileges/index/":"quizzes/database-foundations-sql-privileges--index.json","/book/database-foundations/sql-select/index/":"quizzes/database-foundations-sql-select--index.json","/book/database-foundations/sql-subquery/index/":"quizzes/database-foundations-sql-subquery--index.json","/book/database-foundations/sql-tennis/index/":"quizzes/database-foundations-sql-tennis--index.json","/book/database-foundations/sql-where/index/":"quizzes/database-foundations-sql-where--index.json","/book/db-performance-at-scale/appendix-a/index/":"quizzes/db-performance-at-scale-appendix-a--index.json","/book/db-performance-at-scale/ch01/index/":"quizzes/db-performance-at-scale-ch01--index.json","/book/db-performance-at-scale/ch02/index/":"quizzes/db-performance-at-scale-ch02--index.json","/book/db-performance-at-scale/ch03/index/":"quizzes/db-performance-at-scale-ch03--index.json","/book/db-performance-at-scale/ch04/index/":"quizzes/db-performance-at-scale-ch04--index.json","/book/db-performance-at-scale/ch05/index/":"quizzes/db-performance-at-scale-ch05--index.json","/book/db-performance-at-scale/ch06/index/":"quizzes/db-performance-at-scale-ch06--index.json","/book/db-performance-at-scale/ch07/index/":"quizzes/db-performance-at-scale-ch07--index.json","/book/db-performance-at-scale/ch08/index/":"quizzes/db-performance-at-scale-ch08--index.json","/book/db-performance-at-scale/ch09/index/":"quizzes/db-performance-at-scale-ch09--index.json","/book/db-performance-at-scale/ch10/index/":"quizzes/db-performance-at-scale-ch10--index.json","/book/db-performance-at-scale/ch11/index/":"quizzes/db-performance-at-scale-ch11--index.json","/book/db-performance-at-scale/introduction/index/":"quizzes/db-performance-at-scale-introduction--index.json","/book/devops-roadmap/foundations/introduction/":"quizzes/devops-roadmap-foundations--introduction.json","/book/devops-roadmap/foundations/module-01/":"quizzes/devops-roadmap-foundations--module-01.json","/book/devops-roadmap/foundations/module-02/":"quizzes/devops-roadmap-foundations--module-02.json","/book/devops-roadmap/foundations/module-03/":"quizzes/devops-roadmap-foundations--module-03.json","/book/devops-roadmap/foundations/module-04/":"quizzes/devops-roadmap-foundations--module-04.json","/book/devops-roadmap/foundations/module-05/":"quizzes/devops-roadmap-foundations--module-05.json","/book/devops-roadmap/foundations/module-06/":"quizzes/devops-roadmap-foundations--module-06.json","/book/devops-roadmap/foundations/module-07/":"quizzes/devops-roadmap-foundations--module-07.json","/book/devops-roadmap/foundations/next-steps/":"quizzes/devops-roadmap-foundations--next-steps.json","/book/devops-roadmap/general/faq/":"quizzes/devops-roadmap-general--faq.json","/book/devops-roadmap/getting-started/detailed-index/":"quizzes/devops-roadmap-getting-started--detailed-index.json","/book/devops-roadmap/getting-started/index/":"quizzes/devops-roadmap-getting-started--index.json","/book/devops-roadmap/growth/aiops/":"quizzes/devops-roadmap-growth--aiops.json","/book/devops-roadmap/growth/cloud/":"quizzes/devops-roadmap-growth--cloud.json","/book/devops-roadmap/growth/dataops/":"quizzes/devops-roadmap-growth--dataops.json","/book/devops-roadmap/growth/devops/":"quizzes/devops-roadmap-growth--devops.json","/book/devops-roadmap/growth/devsecops/":"quizzes/devops-roadmap-growth--devsecops.json","/book/devops-roadmap/growth/mlops/":"quizzes/devops-roadmap-growth--mlops.json","/book/devops-roadmap/growth/platform/":"quizzes/devops-roadmap-growth--platform.json","/book/devops-roadmap/interview/best-practices/":"quizzes/devops-roadmap-interview--best-practices.json","/book/devops-roadmap/interview/common-questions/":"quizzes/devops-roadmap-interview--common-questions.json","/book/devops-roadmap/projects/container-best-practices/":"quizzes/devops-roadmap-projects--container-best-practices.json","/book/devops-roadmap/projects/hivebox/":"quizzes/devops-roadmap-projects--hivebox.json","/book/devops-roadmap/general/learning-plan/":"quizzes/devops-roadmap-general--learning-plan.json","/book/devops-roadmap/growth/sre/":"quizzes/devops-roadmap-growth--sre.json","/book/devops-roadmap/interview/scenario-questions/":"quizzes/devops-roadmap-interview--scenario-questions.json","/book/discrete-math/backmatter/index/":"quizzes/discrete-math-backmatter--index.json","/book/discrete-math/backmatter/secaddtops-genfun/":"quizzes/discrete-math-backmatter--secaddtops-genfun.json","/book/discrete-math/backmatter/secaddtops-numbth/":"quizzes/discrete-math-backmatter--secaddtops-numbth.json","/book/discrete-math/ch_counting/index/":"quizzes/discrete-math-ch_counting--index.json","/book/discrete-math/ch_counting/secadvpie/":"quizzes/discrete-math-ch_counting--secadvpie.json","/book/discrete-math/ch_counting/seccomb-proofs/":"quizzes/discrete-math-ch_counting--seccomb-proofs.json","/book/discrete-math/ch_counting/seccount-conc/":"quizzes/discrete-math-ch_counting--seccount-conc.json","/book/discrete-math/ch_counting/seccounting-combine-outcomes/":"quizzes/discrete-math-ch_counting--seccounting-combine-outcomes.json","/book/discrete-math/ch_counting/seccounting-combperm/":"quizzes/discrete-math-ch_counting--seccounting-combperm.json","/book/discrete-math/ch_counting/seccounting-multisets/":"quizzes/discrete-math-ch_counting--seccounting-multisets.json","/book/discrete-math/ch_counting/seccounting-non-disjoint/":"quizzes/discrete-math-ch_counting--seccounting-non-disjoint.json","/book/discrete-math/ch_counting/seccounting-pascal/":"quizzes/discrete-math-ch_counting--seccounting-pascal.json","/book/discrete-math/ch_graphtheory/index/":"quizzes/discrete-math-ch_graphtheory--index.json","/book/discrete-math/ch_graphtheory/seccoloring/":"quizzes/discrete-math-ch_graphtheory--seccoloring.json","/book/discrete-math/ch_graphtheory/secgt-conc/":"quizzes/discrete-math-ch_graphtheory--secgt-conc.json","/book/discrete-math/ch_graphtheory/secgt-intro/":"quizzes/discrete-math-ch_graphtheory--secgt-intro.json","/book/discrete-math/ch_graphtheory/secgt-paths/":"quizzes/discrete-math-ch_graphtheory--secgt-paths.json","/book/discrete-math/ch_graphtheory/secgt-planar/":"quizzes/discrete-math-ch_graphtheory--secgt-planar.json","/book/discrete-math/ch_graphtheory/secgt-relations/":"quizzes/discrete-math-ch_graphtheory--secgt-relations.json","/book/discrete-math/ch_graphtheory/secmatchings/":"quizzes/discrete-math-ch_graphtheory--secmatchings.json","/book/discrete-math/ch_graphtheory/sectrees/":"quizzes/discrete-math-ch_graphtheory--sectrees.json","/book/discrete-math/ch_intro/index/":"quizzes/discrete-math-ch_intro--index.json","/book/discrete-math/ch_intro/secintro-intro/":"quizzes/discrete-math-ch_intro--secintro-intro.json","/book/discrete-math/ch_intro/secintro-structures/":"quizzes/discrete-math-ch_intro--secintro-structures.json","/book/discrete-math/ch_logic/index/":"quizzes/discrete-math-ch_logic--index.json","/book/discrete-math/ch_logic/seclogic-conc/":"quizzes/discrete-math-ch_logic--seclogic-conc.json","/book/discrete-math/ch_logic/seclogic-implications/":"quizzes/discrete-math-ch_logic--seclogic-implications.json","/book/discrete-math/ch_logic/seclogic-proofs/":"quizzes/discrete-math-ch_logic--seclogic-proofs.json","/book/discrete-math/ch_logic/seclogic-rules/":"quizzes/discrete-math-ch_logic--seclogic-rules.json","/book/discrete-math/ch_logic/seclogic-statements/":"quizzes/discrete-math-ch_logic--seclogic-statements.json","/book/discrete-math/ch_logic/seclogic-structures/":"quizzes/discrete-math-ch_logic--seclogic-structures.json","/book/discrete-math/ch_sequences/index/":"quizzes/discrete-math-ch_sequences--index.json","/book/discrete-math/ch_sequences/secseq-exponential/":"quizzes/discrete-math-ch_sequences--secseq-exponential.json","/book/discrete-math/ch_sequences/secseq-growth/":"quizzes/discrete-math-ch_sequences--secseq-growth.json","/book/discrete-math/ch_sequences/secseq-induction/":"quizzes/discrete-math-ch_sequences--secseq-induction.json","/book/discrete-math/ch_sequences/secseq-polynomial/":"quizzes/discrete-math-ch_sequences--secseq-polynomial.json","/book/discrete-math/ch_sequences/secseq-strong-induction/":"quizzes/discrete-math-ch_sequences--secseq-strong-induction.json","/book/discrete-math/ch_sequences/secseqintro/":"quizzes/discrete-math-ch_sequences--secseqintro.json","/book/discrete-math/ch_sequences/secsequences-conc/":"quizzes/discrete-math-ch_sequences--secsequences-conc.json","/book/discrete-math/ch_structures/index/":"quizzes/discrete-math-ch_structures--index.json","/book/discrete-math/ch_structures/secstructures-functions/":"quizzes/discrete-math-ch_structures--secstructures-functions.json","/book/discrete-math/ch_structures/secstructures-sets/":"quizzes/discrete-math-ch_structures--secstructures-sets.json","/book/discrete-math/frontmatter/index/":"quizzes/discrete-math-frontmatter--index.json","/book/discrete-math/preface/index/":"quizzes/discrete-math-preface--index.json","/book/dive-into-systems/c0-introduction/index/":"quizzes/dive-into-systems-c0-introduction--index.json","/book/dive-into-systems/c1-intro/index/":"quizzes/dive-into-systems-c1-intro--index.json","/book/dive-into-systems/c10-asm-takeaways/index/":"quizzes/dive-into-systems-c10-asm-takeaways--index.json","/book/dive-into-systems/c11-memhierarchy/index/":"quizzes/dive-into-systems-c11-memhierarchy--index.json","/book/dive-into-systems/c12-codeopt/index/":"quizzes/dive-into-systems-c12-codeopt--index.json","/book/dive-into-systems/c13-os/index/":"quizzes/dive-into-systems-c13-os--index.json","/book/dive-into-systems/c14-sharedmemory/index/":"quizzes/dive-into-systems-c14-sharedmemory--index.json","/book/dive-into-systems/c15-parallel/index/":"quizzes/dive-into-systems-c15-parallel--index.json","/book/dive-into-systems/c16-appendix-1/index/":"quizzes/dive-into-systems-c16-appendix-1--index.json","/book/dive-into-systems/c17-appendix-2/index/":"quizzes/dive-into-systems-c17-appendix-2--index.json","/book/dive-into-systems/c2-depth/index/":"quizzes/dive-into-systems-c2-depth--index.json","/book/dive-into-systems/c3-debug/index/":"quizzes/dive-into-systems-c3-debug--index.json","/book/dive-into-systems/c4-binary/index/":"quizzes/dive-into-systems-c4-binary--index.json","/book/dive-into-systems/c5-arch/index/":"quizzes/dive-into-systems-c5-arch--index.json","/book/dive-into-systems/c6-asm-intro/index/":"quizzes/dive-into-systems-c6-asm-intro--index.json","/book/dive-into-systems/c7-x86-64/index/":"quizzes/dive-into-systems-c7-x86-64--index.json","/book/dive-into-systems/c8-ia32/index/":"quizzes/dive-into-systems-c8-ia32--index.json","/book/dive-into-systems/c9-arm64/index/":"quizzes/dive-into-systems-c9-arm64--index.json","/book/effective-go/commentary/index/":"quizzes/effective-go-commentary--index.json","/book/effective-go/concurrency/index/":"quizzes/effective-go-concurrency--index.json","/book/effective-go/control-structures/index/":"quizzes/effective-go-control-structures--index.json","/book/effective-go/data/index/":"quizzes/effective-go-data--index.json","/book/effective-go/embedding/index/":"quizzes/effective-go-embedding--index.json","/book/effective-go/errors/index/":"quizzes/effective-go-errors--index.json","/book/effective-go/formatting/index/":"quizzes/effective-go-formatting--index.json","/book/effective-go/functions/index/":"quizzes/effective-go-functions--index.json","/book/effective-go/initialization/index/":"quizzes/effective-go-initialization--index.json","/book/effective-go/interfaces-and-types/index/":"quizzes/effective-go-interfaces-and-types--index.json","/book/effective-go/introduction/index/":"quizzes/effective-go-introduction--index.json","/book/effective-go/methods/index/":"quizzes/effective-go-methods--index.json","/book/effective-go/names/index/":"quizzes/effective-go-names--index.json","/book/effective-go/semicolons/index/":"quizzes/effective-go-semicolons--index.json","/book/effective-go/the-blank-identifier/index/":"quizzes/effective-go-the-blank-identifier--index.json","/book/effective-go/web-server/index/":"quizzes/effective-go-web-server--index.json","/book/frontend-architecture/designing/breaking-things-down/":"quizzes/frontend-architecture-designing--breaking-things-down.json","/book/frontend-architecture/designing/domain-modeling/":"quizzes/frontend-architecture-designing--domain-modeling.json","/book/frontend-architecture/designing/entities-modules-and-components/":"quizzes/frontend-architecture-designing--entities-modules-and-components.json","/book/frontend-architecture/designing/exercise-3-domain-modeling/":"quizzes/frontend-architecture-designing--exercise-3-domain-modeling.json","/book/frontend-architecture/designing/exercise-3-solution/":"quizzes/frontend-architecture-designing--exercise-3-solution.json","/book/frontend-architecture/designing/exercise-4-sequence-diagram/":"quizzes/frontend-architecture-designing--exercise-4-sequence-diagram.json","/book/frontend-architecture/designing/exercise-4-solution/":"quizzes/frontend-architecture-designing--exercise-4-solution.json","/book/frontend-architecture/designing/index/":"quizzes/frontend-architecture-designing--index.json","/book/frontend-architecture/designing/the-design-document/":"quizzes/frontend-architecture-designing--the-design-document.json","/book/frontend-architecture/designing/useful-diagrams/":"quizzes/frontend-architecture-designing--useful-diagrams.json","/book/frontend-architecture/foundations/course-overview/":"quizzes/frontend-architecture-foundations--course-overview.json","/book/frontend-architecture/foundations/index/":"quizzes/frontend-architecture-foundations--index.json","/book/frontend-architecture/foundations/software-design-vs-architecture/":"quizzes/frontend-architecture-foundations--software-design-vs-architecture.json","/book/frontend-architecture/foundations/the-frontend-architect-role/":"quizzes/frontend-architecture-foundations--the-frontend-architect-role.json","/book/frontend-architecture/foundations/what-is-frontend-architecture/":"quizzes/frontend-architecture-foundations--what-is-frontend-architecture.json","/book/frontend-architecture/foundations/what-is-software-architecture/":"quizzes/frontend-architecture-foundations--what-is-software-architecture.json","/book/frontend-architecture/implementing/component-hierarchy-and-breakdown/":"quizzes/frontend-architecture-implementing--component-hierarchy-and-breakdown.json","/book/frontend-architecture/implementing/exercise-5-component-breakdown/":"quizzes/frontend-architecture-implementing--exercise-5-component-breakdown.json","/book/frontend-architecture/implementing/exercise-5-solution/":"quizzes/frontend-architecture-implementing--exercise-5-solution.json","/book/frontend-architecture/implementing/exercise-6-entities/":"quizzes/frontend-architecture-implementing--exercise-6-entities.json","/book/frontend-architecture/implementing/exercise-6-solution/":"quizzes/frontend-architecture-implementing--exercise-6-solution.json","/book/frontend-architecture/implementing/guardrails-and-constraints/":"quizzes/frontend-architecture-implementing--guardrails-and-constraints.json","/book/frontend-architecture/implementing/implementing-entities/":"quizzes/frontend-architecture-implementing--implementing-entities.json","/book/frontend-architecture/implementing/implementing-modules/":"quizzes/frontend-architecture-implementing--implementing-modules.json","/book/frontend-architecture/implementing/index/":"quizzes/frontend-architecture-implementing--index.json","/book/frontend-architecture/implementing/project-setup/":"quizzes/frontend-architecture-implementing--project-setup.json","/book/frontend-architecture/understanding/architectural-decisions/":"quizzes/frontend-architecture-understanding--architectural-decisions.json","/book/frontend-architecture/understanding/architectural-drivers/":"quizzes/frontend-architecture-understanding--architectural-drivers.json","/book/frontend-architecture/understanding/architectural-requirements/":"quizzes/frontend-architecture-understanding--architectural-requirements.json","/book/frontend-architecture/understanding/exercise-1-container-diagram/":"quizzes/frontend-architecture-understanding--exercise-1-container-diagram.json","/book/frontend-architecture/understanding/exercise-1-solution/":"quizzes/frontend-architecture-understanding--exercise-1-solution.json","/book/frontend-architecture/understanding/exercise-2-architectural-requirements/":"quizzes/frontend-architecture-understanding--exercise-2-architectural-requirements.json","/book/frontend-architecture/understanding/exercise-2-solution/":"quizzes/frontend-architecture-understanding--exercise-2-solution.json","/book/frontend-architecture/understanding/index/":"quizzes/frontend-architecture-understanding--index.json","/book/frontend-architecture/understanding/project-introduction/":"quizzes/frontend-architecture-understanding--project-introduction.json","/book/frontend-architecture/understanding/the-c4-model/":"quizzes/frontend-architecture-understanding--the-c4-model.json","/book/frontend-architecture/wrapping-up/goodbye/":"quizzes/frontend-architecture-wrapping-up--goodbye.json","/book/frontend-architecture/wrapping-up/index/":"quizzes/frontend-architecture-wrapping-up--index.json","/book/game-programming-patterns/architecture-performance-and-games/index/":"quizzes/game-programming-patterns-architecture-performance-and-games--index.json","/book/game-programming-patterns/behavioral-patterns/index/":"quizzes/game-programming-patterns-behavioral-patterns--index.json","/book/game-programming-patterns/bytecode/index/":"quizzes/game-programming-patterns-bytecode--index.json","/book/game-programming-patterns/command/index/":"quizzes/game-programming-patterns-command--index.json","/book/game-programming-patterns/component/index/":"quizzes/game-programming-patterns-component--index.json","/book/game-programming-patterns/data-locality/index/":"quizzes/game-programming-patterns-data-locality--index.json","/book/game-programming-patterns/decoupling-patterns/index/":"quizzes/game-programming-patterns-decoupling-patterns--index.json","/book/game-programming-patterns/design-patterns-revisited/index/":"quizzes/game-programming-patterns-design-patterns-revisited--index.json","/book/game-programming-patterns/dirty-flag/index/":"quizzes/game-programming-patterns-dirty-flag--index.json","/book/game-programming-patterns/double-buffer/index/":"quizzes/game-programming-patterns-double-buffer--index.json","/book/game-programming-patterns/event-queue/index/":"quizzes/game-programming-patterns-event-queue--index.json","/book/game-programming-patterns/flyweight/index/":"quizzes/game-programming-patterns-flyweight--index.json","/book/game-programming-patterns/game-loop/index/":"quizzes/game-programming-patterns-game-loop--index.json","/book/game-programming-patterns/introduction/index/":"quizzes/game-programming-patterns-introduction--index.json","/book/game-programming-patterns/object-pool/index/":"quizzes/game-programming-patterns-object-pool--index.json","/book/game-programming-patterns/observer/index/":"quizzes/game-programming-patterns-observer--index.json","/book/game-programming-patterns/optimization-patterns/index/":"quizzes/game-programming-patterns-optimization-patterns--index.json","/book/game-programming-patterns/prototype/index/":"quizzes/game-programming-patterns-prototype--index.json","/book/game-programming-patterns/sequencing-patterns/index/":"quizzes/game-programming-patterns-sequencing-patterns--index.json","/book/game-programming-patterns/service-locator/index/":"quizzes/game-programming-patterns-service-locator--index.json","/book/game-programming-patterns/singleton/index/":"quizzes/game-programming-patterns-singleton--index.json","/book/game-programming-patterns/spatial-partition/index/":"quizzes/game-programming-patterns-spatial-partition--index.json","/book/game-programming-patterns/state/index/":"quizzes/game-programming-patterns-state--index.json","/book/game-programming-patterns/subclass-sandbox/index/":"quizzes/game-programming-patterns-subclass-sandbox--index.json","/book/game-programming-patterns/type-object/index/":"quizzes/game-programming-patterns-type-object--index.json","/book/game-programming-patterns/update-method/index/":"quizzes/game-programming-patterns-update-method--index.json","/book/go-faq/faq/index/":"quizzes/go-faq-faq--index.json","/book/go-production/go/boilerplate-overview/":"quizzes/go-production-go--boilerplate-overview.json","/book/go-production/go/build-packages-functions/":"quizzes/go-production-go--build-packages-functions.json","/book/go-production/go/closures-and-methods/":"quizzes/go-production-go--closures-and-methods.json","/book/go-production/go/concurrency/":"quizzes/go-production-go--concurrency.json","/book/go-production/go/control-flow/":"quizzes/go-production-go--control-flow.json","/book/go-production/go/database-and-errors/":"quizzes/go-production-go--database-and-errors.json","/book/go-production/go/defer-and-reference-types/":"quizzes/go-production-go--defer-and-reference-types.json","/book/go-production/go/documentation/":"quizzes/go-production-go--documentation.json","/book/go-production/go/effective-control-flow/":"quizzes/go-production-go--effective-control-flow.json","/book/go-production/go/effective-functions/":"quizzes/go-production-go--effective-functions.json","/book/go-production/go/effective-methods-concurrency/":"quizzes/go-production-go--effective-methods-concurrency.json","/book/go-production/go/effective-philosophy/":"quizzes/go-production-go--effective-philosophy.json","/book/go-production/go/errors-and-structure/":"quizzes/go-production-go--errors-and-structure.json","/book/go-production/go/generics/":"quizzes/go-production-go--generics.json","/book/go-production/go/interfaces-and-concurrency/":"quizzes/go-production-go--interfaces-and-concurrency.json","/book/go-production/go/interfaces/":"quizzes/go-production-go--interfaces.json","/book/go-production/go/learning-roadmap/":"quizzes/go-production-go--learning-roadmap.json","/book/go-production/go/main-assembly/":"quizzes/go-production-go--main-assembly.json","/book/go-production/go/module-and-main/":"quizzes/go-production-go--module-and-main.json","/book/go-production/go/openapi/":"quizzes/go-production-go--openapi.json","/book/go-production/go/orms-vs-sql/":"quizzes/go-production-go--orms-vs-sql.json","/book/go-production/go/priorities/":"quizzes/go-production-go--priorities.json","/book/go-production/go/project-setup/":"quizzes/go-production-go--project-setup.json","/book/go-production/go/range-and-maps/":"quizzes/go-production-go--range-and-maps.json","/book/go-production/go/server-handlers/":"quizzes/go-production-go--server-handlers.json","/book/go-production/go/slices-and-append/":"quizzes/go-production-go--slices-and-append.json","/book/go-production/go/spec-expressions/":"quizzes/go-production-go--spec-expressions.json","/book/go-production/go/spec-introduction/":"quizzes/go-production-go--spec-introduction.json","/book/go-production/go/spec-scope/":"quizzes/go-production-go--spec-scope.json","/book/go-production/go/spec-type-system/":"quizzes/go-production-go--spec-type-system.json","/book/go-production/go/spec-types-and-channels/":"quizzes/go-production-go--spec-types-and-channels.json","/book/go-production/go/stdlib-and-di/":"quizzes/go-production-go--stdlib-and-di.json","/book/go-production/go/structs-and-arrays/":"quizzes/go-production-go--structs-and-arrays.json","/book/go-production/go/tracing-jobs-email/":"quizzes/go-production-go--tracing-jobs-email.json","/book/go-production/go/variables/":"quizzes/go-production-go--variables.json","/book/go-production/go/why-go/":"quizzes/go-production-go--why-go.json","/book/go-production/go/index/":"quizzes/go-production-go--index.json","/book/go-style/best-practices-1/index/":"quizzes/go-style-best-practices-1--index.json","/book/go-style/best-practices-2/index/":"quizzes/go-style-best-practices-2--index.json","/book/go-style/decisions-1/index/":"quizzes/go-style-decisions-1--index.json","/book/go-style/decisions-2/index/":"quizzes/go-style-decisions-2--index.json","/book/go-style/guide/index/":"quizzes/go-style-guide--index.json","/book/go-style/index/index/":"quizzes/go-style-index--index.json","/book/go-tasker/part1/api-testing-and-docs/":"quizzes/go-tasker-part1--api-testing-and-docs.json","/book/go-tasker/part1/cloning-the-boilerplate/":"quizzes/go-tasker-part1--cloning-the-boilerplate.json","/book/go-tasker/part1/data-models/":"quizzes/go-tasker-part1--data-models.json","/book/go-tasker/part1/database-configuration/":"quizzes/go-tasker-part1--database-configuration.json","/book/go-tasker/part1/database-schema-design/":"quizzes/go-tasker-part1--database-schema-design.json","/book/go-tasker/part1/dto-and-validation/":"quizzes/go-tasker-part1--dto-and-validation.json","/book/go-tasker/part1/environment-configuration/":"quizzes/go-tasker-part1--environment-configuration.json","/book/go-tasker/part1/index/":"quizzes/go-tasker-part1--index.json","/book/go-tasker/part1/object-storage-setup/":"quizzes/go-tasker-part1--object-storage-setup.json","/book/go-tasker/part1/observability-and-email/":"quizzes/go-tasker-part1--observability-and-email.json","/book/go-tasker/part1/project-renaming/":"quizzes/go-tasker-part1--project-renaming.json","/book/go-tasker/part2/comment-and-category-logic/":"quizzes/go-tasker-part2--comment-and-category-logic.json","/book/go-tasker/part2/complex-query-logic/":"quizzes/go-tasker-part2--complex-query-logic.json","/book/go-tasker/part2/create-todo/":"quizzes/go-tasker-part2--create-todo.json","/book/go-tasker/part2/finalizing-create-todo/":"quizzes/go-tasker-part2--finalizing-create-todo.json","/book/go-tasker/part2/get-todo-by-id/":"quizzes/go-tasker-part2--get-todo-by-id.json","/book/go-tasker/part2/handlers-and-routes/":"quizzes/go-tasker-part2--handlers-and-routes.json","/book/go-tasker/part2/index/":"quizzes/go-tasker-part2--index.json","/book/go-tasker/part2/paginated-list/":"quizzes/go-tasker-part2--paginated-list.json","/book/go-tasker/part2/repository-pattern/":"quizzes/go-tasker-part2--repository-pattern.json","/book/go-tasker/part2/schema-and-api-testing/":"quizzes/go-tasker-part2--schema-and-api-testing.json","/book/go-tasker/part2/service-layer/":"quizzes/go-tasker-part2--service-layer.json","/book/go-tasker/part2/sql-query/":"quizzes/go-tasker-part2--sql-query.json","/book/go-tasker/part2/stats-and-category-repository/":"quizzes/go-tasker-part2--stats-and-category-repository.json","/book/go-tasker/part2/update-and-delete/":"quizzes/go-tasker-part2--update-and-delete.json","/book/go-tasker/part3/attachment-endpoints/":"quizzes/go-tasker-part3--attachment-endpoints.json","/book/go-tasker/part3/attachment-repository/":"quizzes/go-tasker-part3--attachment-repository.json","/book/go-tasker/part3/cron-entrypoint/":"quizzes/go-tasker-part3--cron-entrypoint.json","/book/go-tasker/part3/cron-module-setup/":"quizzes/go-tasker-part3--cron-module-setup.json","/book/go-tasker/part3/email-templates/":"quizzes/go-tasker-part3--email-templates.json","/book/go-tasker/part3/end-to-end-run/":"quizzes/go-tasker-part3--end-to-end-run.json","/book/go-tasker/part3/index/":"quizzes/go-tasker-part3--index.json","/book/go-tasker/part3/job-queue-and-workers/":"quizzes/go-tasker-part3--job-queue-and-workers.json","/book/go-tasker/part3/notification-jobs/":"quizzes/go-tasker-part3--notification-jobs.json","/book/go-tasker/part3/reminder-email-job/":"quizzes/go-tasker-part3--reminder-email-job.json","/book/go-tasker/part3/s3-presigned-urls/":"quizzes/go-tasker-part3--s3-presigned-urls.json","/book/go-tasker/part4/backend-production-settings/":"quizzes/go-tasker-part4--backend-production-settings.json","/book/go-tasker/part4/cron-jobs-in-production/":"quizzes/go-tasker-part4--cron-jobs-in-production.json","/book/go-tasker/part4/deploying-on-sevalla/":"quizzes/go-tasker-part4--deploying-on-sevalla.json","/book/go-tasker/part4/deployment-preparation/":"quizzes/go-tasker-part4--deployment-preparation.json","/book/go-tasker/part4/frontend-api-contract-benefits/":"quizzes/go-tasker-part4--frontend-api-contract-benefits.json","/book/go-tasker/part4/frontend-feature-demonstration/":"quizzes/go-tasker-part4--frontend-feature-demonstration.json","/book/go-tasker/part4/frontend-server-launch/":"quizzes/go-tasker-part4--frontend-server-launch.json","/book/go-tasker/part4/index/":"quizzes/go-tasker-part4--index.json","/book/go-tasker/part4/observability-and-final-review/":"quizzes/go-tasker-part4--observability-and-final-review.json","/book/go-tasker/part4/overview-and-testing-setup/":"quizzes/go-tasker-part4--overview-and-testing-setup.json","/book/go-tasker/part4/post-deployment-validation/":"quizzes/go-tasker-part4--post-deployment-validation.json","/book/go-tasker/part4/remaining-repository-tests/":"quizzes/go-tasker-part4--remaining-repository-tests.json","/book/go-tasker/part4/repository-integration-tests/":"quizzes/go-tasker-part4--repository-integration-tests.json","/book/go-tasker/part4/verifying-the-deployment/":"quizzes/go-tasker-part4--verifying-the-deployment.json","/book/go-tour/basics/index/":"quizzes/go-tour-basics--index.json","/book/go-tour/basics/p10/":"quizzes/go-tour-basics--p10.json","/book/go-tour/basics/p11/":"quizzes/go-tour-basics--p11.json","/book/go-tour/basics/p12/":"quizzes/go-tour-basics--p12.json","/book/go-tour/basics/p13/":"quizzes/go-tour-basics--p13.json","/book/go-tour/basics/p14/":"quizzes/go-tour-basics--p14.json","/book/go-tour/basics/p15/":"quizzes/go-tour-basics--p15.json","/book/go-tour/basics/p16/":"quizzes/go-tour-basics--p16.json","/book/go-tour/basics/p17/":"quizzes/go-tour-basics--p17.json","/book/go-tour/basics/p2/":"quizzes/go-tour-basics--p2.json","/book/go-tour/basics/p3/":"quizzes/go-tour-basics--p3.json","/book/go-tour/basics/p4/":"quizzes/go-tour-basics--p4.json","/book/go-tour/basics/p5/":"quizzes/go-tour-basics--p5.json","/book/go-tour/basics/p7/":"quizzes/go-tour-basics--p7.json","/book/go-tour/basics/p8/":"quizzes/go-tour-basics--p8.json","/book/go-tour/basics/p9/":"quizzes/go-tour-basics--p9.json","/book/go-tour/concurrency/index/":"quizzes/go-tour-concurrency--index.json","/book/go-tour/concurrency/p10/":"quizzes/go-tour-concurrency--p10.json","/book/go-tour/concurrency/p11/":"quizzes/go-tour-concurrency--p11.json","/book/go-tour/concurrency/p2/":"quizzes/go-tour-concurrency--p2.json","/book/go-tour/concurrency/p3/":"quizzes/go-tour-concurrency--p3.json","/book/go-tour/concurrency/p4/":"quizzes/go-tour-concurrency--p4.json","/book/go-tour/concurrency/p5/":"quizzes/go-tour-concurrency--p5.json","/book/go-tour/concurrency/p6/":"quizzes/go-tour-concurrency--p6.json","/book/go-tour/concurrency/p7/":"quizzes/go-tour-concurrency--p7.json","/book/go-tour/concurrency/p8/":"quizzes/go-tour-concurrency--p8.json","/book/go-tour/concurrency/p9/":"quizzes/go-tour-concurrency--p9.json","/book/go-tour/flowcontrol/index/":"quizzes/go-tour-flowcontrol--index.json","/book/go-tour/flowcontrol/p10/":"quizzes/go-tour-flowcontrol--p10.json","/book/go-tour/flowcontrol/p11/":"quizzes/go-tour-flowcontrol--p11.json","/book/go-tour/flowcontrol/p12/":"quizzes/go-tour-flowcontrol--p12.json","/book/go-tour/flowcontrol/p13/":"quizzes/go-tour-flowcontrol--p13.json","/book/go-tour/flowcontrol/p14/":"quizzes/go-tour-flowcontrol--p14.json","/book/go-tour/flowcontrol/p3/":"quizzes/go-tour-flowcontrol--p3.json","/book/go-tour/flowcontrol/p4/":"quizzes/go-tour-flowcontrol--p4.json","/book/go-tour/flowcontrol/p5/":"quizzes/go-tour-flowcontrol--p5.json","/book/go-tour/flowcontrol/p6/":"quizzes/go-tour-flowcontrol--p6.json","/book/go-tour/flowcontrol/p7/":"quizzes/go-tour-flowcontrol--p7.json","/book/go-tour/flowcontrol/p8/":"quizzes/go-tour-flowcontrol--p8.json","/book/go-tour/flowcontrol/p9/":"quizzes/go-tour-flowcontrol--p9.json","/book/go-tour/generics/index/":"quizzes/go-tour-generics--index.json","/book/go-tour/generics/p2/":"quizzes/go-tour-generics--p2.json","/book/go-tour/generics/p3/":"quizzes/go-tour-generics--p3.json","/book/go-tour/methods/index/":"quizzes/go-tour-methods--index.json","/book/go-tour/methods/p10/":"quizzes/go-tour-methods--p10.json","/book/go-tour/methods/p11/":"quizzes/go-tour-methods--p11.json","/book/go-tour/methods/p12/":"quizzes/go-tour-methods--p12.json","/book/go-tour/methods/p13/":"quizzes/go-tour-methods--p13.json","/book/go-tour/methods/p14/":"quizzes/go-tour-methods--p14.json","/book/go-tour/methods/p15/":"quizzes/go-tour-methods--p15.json","/book/go-tour/methods/p16/":"quizzes/go-tour-methods--p16.json","/book/go-tour/methods/p17/":"quizzes/go-tour-methods--p17.json","/book/go-tour/methods/p18/":"quizzes/go-tour-methods--p18.json","/book/go-tour/methods/p19/":"quizzes/go-tour-methods--p19.json","/book/go-tour/methods/p2/":"quizzes/go-tour-methods--p2.json","/book/go-tour/methods/p20/":"quizzes/go-tour-methods--p20.json","/book/go-tour/methods/p21/":"quizzes/go-tour-methods--p21.json","/book/go-tour/methods/p23/":"quizzes/go-tour-methods--p23.json","/book/go-tour/methods/p24/":"quizzes/go-tour-methods--p24.json","/book/go-tour/methods/p25/":"quizzes/go-tour-methods--p25.json","/book/go-tour/methods/p26/":"quizzes/go-tour-methods--p26.json","/book/go-tour/methods/p3/":"quizzes/go-tour-methods--p3.json","/book/go-tour/methods/p4/":"quizzes/go-tour-methods--p4.json","/book/go-tour/methods/p5/":"quizzes/go-tour-methods--p5.json","/book/go-tour/methods/p6/":"quizzes/go-tour-methods--p6.json","/book/go-tour/methods/p7/":"quizzes/go-tour-methods--p7.json","/book/go-tour/methods/p8/":"quizzes/go-tour-methods--p8.json","/book/go-tour/methods/p9/":"quizzes/go-tour-methods--p9.json","/book/go-tour/moretypes/index/":"quizzes/go-tour-moretypes--index.json","/book/go-tour/moretypes/p10/":"quizzes/go-tour-moretypes--p10.json","/book/go-tour/moretypes/p11/":"quizzes/go-tour-moretypes--p11.json","/book/go-tour/moretypes/p12/":"quizzes/go-tour-moretypes--p12.json","/book/go-tour/moretypes/p13/":"quizzes/go-tour-moretypes--p13.json","/book/go-tour/moretypes/p15/":"quizzes/go-tour-moretypes--p15.json","/book/go-tour/moretypes/p16/":"quizzes/go-tour-moretypes--p16.json","/book/go-tour/moretypes/p17/":"quizzes/go-tour-moretypes--p17.json","/book/go-tour/moretypes/p18/":"quizzes/go-tour-moretypes--p18.json","/book/go-tour/moretypes/p19/":"quizzes/go-tour-moretypes--p19.json","/book/go-tour/moretypes/p21/":"quizzes/go-tour-moretypes--p21.json","/book/go-tour/moretypes/p22/":"quizzes/go-tour-moretypes--p22.json","/book/go-tour/moretypes/p23/":"quizzes/go-tour-moretypes--p23.json","/book/go-tour/moretypes/p24/":"quizzes/go-tour-moretypes--p24.json","/book/go-tour/moretypes/p25/":"quizzes/go-tour-moretypes--p25.json","/book/go-tour/moretypes/p26/":"quizzes/go-tour-moretypes--p26.json","/book/go-tour/moretypes/p27/":"quizzes/go-tour-moretypes--p27.json","/book/go-tour/moretypes/p4/":"quizzes/go-tour-moretypes--p4.json","/book/go-tour/moretypes/p5/":"quizzes/go-tour-moretypes--p5.json","/book/go-tour/moretypes/p6/":"quizzes/go-tour-moretypes--p6.json","/book/go-tour/moretypes/p7/":"quizzes/go-tour-moretypes--p7.json","/book/go-tour/moretypes/p8/":"quizzes/go-tour-moretypes--p8.json","/book/go-tour/moretypes/p9/":"quizzes/go-tour-moretypes--p9.json","/book/go-tour/welcome/index/":"quizzes/go-tour-welcome--index.json","/book/go-tour/welcome/p2/":"quizzes/go-tour-welcome--p2.json","/book/go-tour/welcome/p3/":"quizzes/go-tour-welcome--p3.json","/book/go-tour/welcome/p4/":"quizzes/go-tour-welcome--p4.json","/book/go-tour/welcome/p5/":"quizzes/go-tour-welcome--p5.json","/book/go-tour/basics/p6/":"quizzes/go-tour-basics--p6.json","/book/go-tour/flowcontrol/p2/":"quizzes/go-tour-flowcontrol--p2.json","/book/go-tour/moretypes/p2/":"quizzes/go-tour-moretypes--p2.json","/book/go-tour/moretypes/p3/":"quizzes/go-tour-moretypes--p3.json","/book/go-tour/moretypes/p14/":"quizzes/go-tour-moretypes--p14.json","/book/go-tour/moretypes/p20/":"quizzes/go-tour-moretypes--p20.json","/book/go-tour/methods/p22/":"quizzes/go-tour-methods--p22.json","/book/hello-algo/chapter_appendix/contribution/":"quizzes/hello-algo-chapter_appendix--contribution.json","/book/hello-algo/chapter_appendix/installation/":"quizzes/hello-algo-chapter_appendix--installation.json","/book/hello-algo/chapter_appendix/terminology/":"quizzes/hello-algo-chapter_appendix--terminology.json","/book/hello-algo/chapter_array_and_linkedlist/array/":"quizzes/hello-algo-chapter_array_and_linkedlist--array.json","/book/hello-algo/chapter_array_and_linkedlist/exercises/":"quizzes/hello-algo-chapter_array_and_linkedlist--exercises.json","/book/hello-algo/chapter_array_and_linkedlist/linked_list/":"quizzes/hello-algo-chapter_array_and_linkedlist--linked_list.json","/book/hello-algo/chapter_array_and_linkedlist/list/":"quizzes/hello-algo-chapter_array_and_linkedlist--list.json","/book/hello-algo/chapter_array_and_linkedlist/ram_and_cache/":"quizzes/hello-algo-chapter_array_and_linkedlist--ram_and_cache.json","/book/hello-algo/chapter_array_and_linkedlist/summary/":"quizzes/hello-algo-chapter_array_and_linkedlist--summary.json","/book/hello-algo/chapter_backtracking/backtracking_algorithm/":"quizzes/hello-algo-chapter_backtracking--backtracking_algorithm.json","/book/hello-algo/chapter_backtracking/exercises/":"quizzes/hello-algo-chapter_backtracking--exercises.json","/book/hello-algo/chapter_backtracking/n_queens_problem/":"quizzes/hello-algo-chapter_backtracking--n_queens_problem.json","/book/hello-algo/chapter_backtracking/permutations_problem/":"quizzes/hello-algo-chapter_backtracking--permutations_problem.json","/book/hello-algo/chapter_backtracking/subset_sum_problem/":"quizzes/hello-algo-chapter_backtracking--subset_sum_problem.json","/book/hello-algo/chapter_backtracking/summary/":"quizzes/hello-algo-chapter_backtracking--summary.json","/book/hello-algo/chapter_computational_complexity/exercises/":"quizzes/hello-algo-chapter_computational_complexity--exercises.json","/book/hello-algo/chapter_computational_complexity/iteration_and_recursion/":"quizzes/hello-algo-chapter_computational_complexity--iteration_and_recursion.json","/book/hello-algo/chapter_computational_complexity/performance_evaluation/":"quizzes/hello-algo-chapter_computational_complexity--performance_evaluation.json","/book/hello-algo/chapter_computational_complexity/space_complexity/":"quizzes/hello-algo-chapter_computational_complexity--space_complexity.json","/book/hello-algo/chapter_computational_complexity/summary/":"quizzes/hello-algo-chapter_computational_complexity--summary.json","/book/hello-algo/chapter_computational_complexity/time_complexity/":"quizzes/hello-algo-chapter_computational_complexity--time_complexity.json","/book/hello-algo/chapter_data_structure/basic_data_types/":"quizzes/hello-algo-chapter_data_structure--basic_data_types.json","/book/hello-algo/chapter_data_structure/character_encoding/":"quizzes/hello-algo-chapter_data_structure--character_encoding.json","/book/hello-algo/chapter_data_structure/classification_of_data_structure/":"quizzes/hello-algo-chapter_data_structure--classification_of_data_structure.json","/book/hello-algo/chapter_data_structure/exercises/":"quizzes/hello-algo-chapter_data_structure--exercises.json","/book/hello-algo/chapter_data_structure/number_encoding/":"quizzes/hello-algo-chapter_data_structure--number_encoding.json","/book/hello-algo/chapter_data_structure/summary/":"quizzes/hello-algo-chapter_data_structure--summary.json","/book/hello-algo/chapter_divide_and_conquer/binary_search_recur/":"quizzes/hello-algo-chapter_divide_and_conquer--binary_search_recur.json","/book/hello-algo/chapter_divide_and_conquer/build_binary_tree_problem/":"quizzes/hello-algo-chapter_divide_and_conquer--build_binary_tree_problem.json","/book/hello-algo/chapter_divide_and_conquer/divide_and_conquer/":"quizzes/hello-algo-chapter_divide_and_conquer--divide_and_conquer.json","/book/hello-algo/chapter_divide_and_conquer/exercises/":"quizzes/hello-algo-chapter_divide_and_conquer--exercises.json","/book/hello-algo/chapter_divide_and_conquer/hanota_problem/":"quizzes/hello-algo-chapter_divide_and_conquer--hanota_problem.json","/book/hello-algo/chapter_divide_and_conquer/summary/":"quizzes/hello-algo-chapter_divide_and_conquer--summary.json","/book/hello-algo/chapter_dynamic_programming/dp_problem_features/":"quizzes/hello-algo-chapter_dynamic_programming--dp_problem_features.json","/book/hello-algo/chapter_dynamic_programming/dp_solution_pipeline/":"quizzes/hello-algo-chapter_dynamic_programming--dp_solution_pipeline.json","/book/hello-algo/chapter_dynamic_programming/edit_distance_problem/":"quizzes/hello-algo-chapter_dynamic_programming--edit_distance_problem.json","/book/hello-algo/chapter_dynamic_programming/exercises/":"quizzes/hello-algo-chapter_dynamic_programming--exercises.json","/book/hello-algo/chapter_dynamic_programming/intro_to_dynamic_programming/":"quizzes/hello-algo-chapter_dynamic_programming--intro_to_dynamic_programming.json","/book/hello-algo/chapter_dynamic_programming/knapsack_problem/":"quizzes/hello-algo-chapter_dynamic_programming--knapsack_problem.json","/book/hello-algo/chapter_dynamic_programming/summary/":"quizzes/hello-algo-chapter_dynamic_programming--summary.json","/book/hello-algo/chapter_dynamic_programming/unbounded_knapsack_problem/":"quizzes/hello-algo-chapter_dynamic_programming--unbounded_knapsack_problem.json","/book/hello-algo/chapter_graph/exercises/":"quizzes/hello-algo-chapter_graph--exercises.json","/book/hello-algo/chapter_graph/graph_operations/":"quizzes/hello-algo-chapter_graph--graph_operations.json","/book/hello-algo/chapter_graph/graph_traversal/":"quizzes/hello-algo-chapter_graph--graph_traversal.json","/book/hello-algo/chapter_graph/graph/":"quizzes/hello-algo-chapter_graph--graph.json","/book/hello-algo/chapter_graph/summary/":"quizzes/hello-algo-chapter_graph--summary.json","/book/hello-algo/chapter_greedy/exercises/":"quizzes/hello-algo-chapter_greedy--exercises.json","/book/hello-algo/chapter_greedy/fractional_knapsack_problem/":"quizzes/hello-algo-chapter_greedy--fractional_knapsack_problem.json","/book/hello-algo/chapter_greedy/greedy_algorithm/":"quizzes/hello-algo-chapter_greedy--greedy_algorithm.json","/book/hello-algo/chapter_greedy/max_capacity_problem/":"quizzes/hello-algo-chapter_greedy--max_capacity_problem.json","/book/hello-algo/chapter_greedy/max_product_cutting_problem/":"quizzes/hello-algo-chapter_greedy--max_product_cutting_problem.json","/book/hello-algo/chapter_greedy/summary/":"quizzes/hello-algo-chapter_greedy--summary.json","/book/hello-algo/chapter_hashing/hash_algorithm/":"quizzes/hello-algo-chapter_hashing--hash_algorithm.json","/book/hello-algo/chapter_hashing/hash_collision/":"quizzes/hello-algo-chapter_hashing--hash_collision.json","/book/hello-algo/chapter_hashing/hash_map/":"quizzes/hello-algo-chapter_hashing--hash_map.json","/book/hello-algo/chapter_heap/build_heap/":"quizzes/hello-algo-chapter_heap--build_heap.json","/book/hello-algo/chapter_heap/exercises/":"quizzes/hello-algo-chapter_heap--exercises.json","/book/hello-algo/chapter_heap/heap/":"quizzes/hello-algo-chapter_heap--heap.json","/book/hello-algo/chapter_heap/summary/":"quizzes/hello-algo-chapter_heap--summary.json","/book/hello-algo/chapter_heap/top_k/":"quizzes/hello-algo-chapter_heap--top_k.json","/book/hello-algo/chapter_hello_algo/index/":"quizzes/hello-algo-chapter_hello_algo--index.json","/book/hello-algo/chapter_introduction/algorithms_are_everywhere/":"quizzes/hello-algo-chapter_introduction--algorithms_are_everywhere.json","/book/hello-algo/chapter_introduction/summary/":"quizzes/hello-algo-chapter_introduction--summary.json","/book/hello-algo/chapter_introduction/what_is_dsa/":"quizzes/hello-algo-chapter_introduction--what_is_dsa.json","/book/hello-algo/chapter_preface/about_the_book/":"quizzes/hello-algo-chapter_preface--about_the_book.json","/book/hello-algo/chapter_preface/suggestions/":"quizzes/hello-algo-chapter_preface--suggestions.json","/book/hello-algo/chapter_preface/summary/":"quizzes/hello-algo-chapter_preface--summary.json","/book/hello-algo/chapter_reference/index/":"quizzes/hello-algo-chapter_reference--index.json","/book/hello-algo/chapter_searching/binary_search_edge/":"quizzes/hello-algo-chapter_searching--binary_search_edge.json","/book/hello-algo/chapter_searching/binary_search_insertion/":"quizzes/hello-algo-chapter_searching--binary_search_insertion.json","/book/hello-algo/chapter_searching/binary_search/":"quizzes/hello-algo-chapter_searching--binary_search.json","/book/hello-algo/chapter_searching/exercises/":"quizzes/hello-algo-chapter_searching--exercises.json","/book/hello-algo/chapter_searching/replace_linear_by_hashing/":"quizzes/hello-algo-chapter_searching--replace_linear_by_hashing.json","/book/hello-algo/chapter_searching/searching_algorithm_revisited/":"quizzes/hello-algo-chapter_searching--searching_algorithm_revisited.json","/book/hello-algo/chapter_searching/summary/":"quizzes/hello-algo-chapter_searching--summary.json","/book/hello-algo/chapter_sorting/bubble_sort/":"quizzes/hello-algo-chapter_sorting--bubble_sort.json","/book/hello-algo/chapter_sorting/bucket_sort/":"quizzes/hello-algo-chapter_sorting--bucket_sort.json","/book/hello-algo/chapter_sorting/counting_sort/":"quizzes/hello-algo-chapter_sorting--counting_sort.json","/book/hello-algo/chapter_sorting/exercises/":"quizzes/hello-algo-chapter_sorting--exercises.json","/book/hello-algo/chapter_sorting/heap_sort/":"quizzes/hello-algo-chapter_sorting--heap_sort.json","/book/hello-algo/chapter_sorting/insertion_sort/":"quizzes/hello-algo-chapter_sorting--insertion_sort.json","/book/hello-algo/chapter_sorting/merge_sort/":"quizzes/hello-algo-chapter_sorting--merge_sort.json","/book/hello-algo/chapter_sorting/quick_sort/":"quizzes/hello-algo-chapter_sorting--quick_sort.json","/book/hello-algo/chapter_sorting/radix_sort/":"quizzes/hello-algo-chapter_sorting--radix_sort.json","/book/hello-algo/chapter_sorting/sorting_algorithm/":"quizzes/hello-algo-chapter_sorting--sorting_algorithm.json","/book/hello-algo/chapter_sorting/summary/":"quizzes/hello-algo-chapter_sorting--summary.json","/book/hello-algo/chapter_stack_and_queue/queue/":"quizzes/hello-algo-chapter_stack_and_queue--queue.json","/book/hello-algo/chapter_stack_and_queue/stack/":"quizzes/hello-algo-chapter_stack_and_queue--stack.json","/book/hello-algo/chapter_tree/array_representation_of_tree/":"quizzes/hello-algo-chapter_tree--array_representation_of_tree.json","/book/hello-algo/chapter_tree/avl_tree/":"quizzes/hello-algo-chapter_tree--avl_tree.json","/book/hello-algo/chapter_tree/binary_search_tree/":"quizzes/hello-algo-chapter_tree--binary_search_tree.json","/book/hello-algo/chapter_tree/binary_tree_traversal/":"quizzes/hello-algo-chapter_tree--binary_tree_traversal.json","/book/hello-algo/chapter_tree/binary_tree/":"quizzes/hello-algo-chapter_tree--binary_tree.json","/book/hello-algo/chapter_tree/exercises/":"quizzes/hello-algo-chapter_tree--exercises.json","/book/hello-algo/chapter_tree/summary/":"quizzes/hello-algo-chapter_tree--summary.json","/book/hello-algo/chapter_stack_and_queue/summary/":"quizzes/hello-algo-chapter_stack_and_queue--summary.json","/book/hello-algo/chapter_sorting/selection_sort/":"quizzes/hello-algo-chapter_sorting--selection_sort.json","/book/hello-algo/chapter_hashing/summary/":"quizzes/hello-algo-chapter_hashing--summary.json","/book/hello-algo/chapter_stack_and_queue/deque/":"quizzes/hello-algo-chapter_stack_and_queue--deque.json","/book/hello-algo/chapter_stack_and_queue/exercises/":"quizzes/hello-algo-chapter_stack_and_queue--exercises.json","/book/hello-algo/chapter_hashing/exercises/":"quizzes/hello-algo-chapter_hashing--exercises.json","/book/hono/agents/cli/":"quizzes/hono-agents--cli.json","/book/hono/agents/index/":"quizzes/hono-agents--index.json","/book/hono/api/context/":"quizzes/hono-api--context.json","/book/hono/api/exception/":"quizzes/hono-api--exception.json","/book/hono/api/hono/":"quizzes/hono-api--hono.json","/book/hono/api/index/":"quizzes/hono-api--index.json","/book/hono/api/presets/":"quizzes/hono-api--presets.json","/book/hono/api/request/":"quizzes/hono-api--request.json","/book/hono/api/routing/":"quizzes/hono-api--routing.json","/book/hono/concepts/benchmarks/":"quizzes/hono-concepts--benchmarks.json","/book/hono/concepts/developer-experience/":"quizzes/hono-concepts--developer-experience.json","/book/hono/concepts/index/":"quizzes/hono-concepts--index.json","/book/hono/concepts/middleware/":"quizzes/hono-concepts--middleware.json","/book/hono/concepts/routers/":"quizzes/hono-concepts--routers.json","/book/hono/concepts/stacks/":"quizzes/hono-concepts--stacks.json","/book/hono/concepts/web-standard/":"quizzes/hono-concepts--web-standard.json","/book/hono/getting-started/ali-function-compute/":"quizzes/hono-getting-started--ali-function-compute.json","/book/hono/getting-started/aws-lambda/":"quizzes/hono-getting-started--aws-lambda.json","/book/hono/getting-started/azure-functions/":"quizzes/hono-getting-started--azure-functions.json","/book/hono/getting-started/basic/":"quizzes/hono-getting-started--basic.json","/book/hono/getting-started/bun/":"quizzes/hono-getting-started--bun.json","/book/hono/getting-started/cloudbase/":"quizzes/hono-getting-started--cloudbase.json","/book/hono/getting-started/cloudflare-pages/":"quizzes/hono-getting-started--cloudflare-pages.json","/book/hono/getting-started/cloudflare-workers-vite/":"quizzes/hono-getting-started--cloudflare-workers-vite.json","/book/hono/getting-started/cloudflare-workers/":"quizzes/hono-getting-started--cloudflare-workers.json","/book/hono/getting-started/deno/":"quizzes/hono-getting-started--deno.json","/book/hono/getting-started/fastly/":"quizzes/hono-getting-started--fastly.json","/book/hono/getting-started/google-cloud-run/":"quizzes/hono-getting-started--google-cloud-run.json","/book/hono/getting-started/index/":"quizzes/hono-getting-started--index.json","/book/hono/getting-started/lambda-edge/":"quizzes/hono-getting-started--lambda-edge.json","/book/hono/getting-started/netlify/":"quizzes/hono-getting-started--netlify.json","/book/hono/getting-started/nextjs/":"quizzes/hono-getting-started--nextjs.json","/book/hono/getting-started/nodejs/":"quizzes/hono-getting-started--nodejs.json","/book/hono/getting-started/service-worker/":"quizzes/hono-getting-started--service-worker.json","/book/hono/getting-started/supabase-functions/":"quizzes/hono-getting-started--supabase-functions.json","/book/hono/getting-started/vercel/":"quizzes/hono-getting-started--vercel.json","/book/hono/getting-started/webassembly-wasi/":"quizzes/hono-getting-started--webassembly-wasi.json","/book/hono/guides/best-practices/":"quizzes/hono-guides--best-practices.json","/book/hono/guides/create-hono/":"quizzes/hono-guides--create-hono.json","/book/hono/guides/examples/":"quizzes/hono-guides--examples.json","/book/hono/guides/helpers/":"quizzes/hono-guides--helpers.json","/book/hono/guides/index/":"quizzes/hono-guides--index.json","/book/hono/guides/jsx-dom/":"quizzes/hono-guides--jsx-dom.json","/book/hono/guides/jsx/":"quizzes/hono-guides--jsx.json","/book/hono/guides/middleware/":"quizzes/hono-guides--middleware.json","/book/hono/guides/others/":"quizzes/hono-guides--others.json","/book/hono/guides/rpc/":"quizzes/hono-guides--rpc.json","/book/hono/guides/testing/":"quizzes/hono-guides--testing.json","/book/hono/guides/validation/":"quizzes/hono-guides--validation.json","/book/hono/helpers/adapter/":"quizzes/hono-helpers--adapter.json","/book/hono/helpers/conninfo/":"quizzes/hono-helpers--conninfo.json","/book/hono/helpers/cookie/":"quizzes/hono-helpers--cookie.json","/book/hono/helpers/css/":"quizzes/hono-helpers--css.json","/book/hono/helpers/dev/":"quizzes/hono-helpers--dev.json","/book/hono/helpers/factory/":"quizzes/hono-helpers--factory.json","/book/hono/helpers/html/":"quizzes/hono-helpers--html.json","/book/hono/helpers/index/":"quizzes/hono-helpers--index.json","/book/hono/helpers/jwt/":"quizzes/hono-helpers--jwt.json","/book/hono/helpers/proxy/":"quizzes/hono-helpers--proxy.json","/book/hono/helpers/route/":"quizzes/hono-helpers--route.json","/book/hono/helpers/ssg/":"quizzes/hono-helpers--ssg.json","/book/hono/helpers/streaming/":"quizzes/hono-helpers--streaming.json","/book/hono/helpers/testing/":"quizzes/hono-helpers--testing.json","/book/hono/helpers/websocket/":"quizzes/hono-helpers--websocket.json","/book/hono/middleware-builtin/bearer-auth/":"quizzes/hono-middleware-builtin--bearer-auth.json","/book/hono/middleware-builtin/body-limit/":"quizzes/hono-middleware-builtin--body-limit.json","/book/hono/middleware-builtin/cache/":"quizzes/hono-middleware-builtin--cache.json","/book/hono/middleware-builtin/combine/":"quizzes/hono-middleware-builtin--combine.json","/book/hono/middleware-builtin/compress/":"quizzes/hono-middleware-builtin--compress.json","/book/hono/middleware-builtin/context-storage/":"quizzes/hono-middleware-builtin--context-storage.json","/book/hono/middleware-builtin/cors/":"quizzes/hono-middleware-builtin--cors.json","/book/hono/middleware-builtin/csrf/":"quizzes/hono-middleware-builtin--csrf.json","/book/hono/middleware-builtin/etag/":"quizzes/hono-middleware-builtin--etag.json","/book/hono/middleware-builtin/index/":"quizzes/hono-middleware-builtin--index.json","/book/hono/middleware-builtin/ip-restriction/":"quizzes/hono-middleware-builtin--ip-restriction.json","/book/hono/middleware-builtin/jsx-renderer/":"quizzes/hono-middleware-builtin--jsx-renderer.json","/book/hono/middleware-builtin/jwk/":"quizzes/hono-middleware-builtin--jwk.json","/book/hono/middleware-builtin/jwt/":"quizzes/hono-middleware-builtin--jwt.json","/book/hono/middleware-builtin/language/":"quizzes/hono-middleware-builtin--language.json","/book/hono/middleware-builtin/logger/":"quizzes/hono-middleware-builtin--logger.json","/book/hono/middleware-builtin/method-not-allowed/":"quizzes/hono-middleware-builtin--method-not-allowed.json","/book/hono/middleware-builtin/method-override/":"quizzes/hono-middleware-builtin--method-override.json","/book/hono/middleware-builtin/mount/":"quizzes/hono-middleware-builtin--mount.json","/book/hono/middleware-builtin/pretty-json/":"quizzes/hono-middleware-builtin--pretty-json.json","/book/hono/middleware-builtin/request-id/":"quizzes/hono-middleware-builtin--request-id.json","/book/hono/middleware-builtin/secure-headers/":"quizzes/hono-middleware-builtin--secure-headers.json","/book/hono/middleware-builtin/timeout/":"quizzes/hono-middleware-builtin--timeout.json","/book/hono/middleware-builtin/timing/":"quizzes/hono-middleware-builtin--timing.json","/book/hono/middleware-builtin/trailing-slash/":"quizzes/hono-middleware-builtin--trailing-slash.json","/book/hono/middleware-third-party/index/":"quizzes/hono-middleware-third-party--index.json","/book/hono/guides/faq/":"quizzes/hono-guides--faq.json","/book/how-to-write-go-code/code-organization/index/":"quizzes/how-to-write-go-code-code-organization--index.json","/book/how-to-write-go-code/testing/index/":"quizzes/how-to-write-go-code-testing--index.json","/book/how-to-write-go-code/your-first-program/index/":"quizzes/how-to-write-go-code-your-first-program--index.json","/book/how-to-write-go-code/introduction/index/":"quizzes/how-to-write-go-code-introduction--index.json","/book/how-to-write-go-code/getting-help/index/":"quizzes/how-to-write-go-code-getting-help--index.json","/book/how-to-write-go-code/whats-next/index/":"quizzes/how-to-write-go-code-whats-next--index.json","/book/hpbn/brief-history-of-http/index/":"quizzes/hpbn-brief-history-of-http--index.json","/book/hpbn/building-blocks-of-tcp/index/":"quizzes/hpbn-building-blocks-of-tcp--index.json","/book/hpbn/building-blocks-of-udp/index/":"quizzes/hpbn-building-blocks-of-udp--index.json","/book/hpbn/http1x/index/":"quizzes/hpbn-http1x--index.json","/book/hpbn/http2/index/":"quizzes/hpbn-http2--index.json","/book/hpbn/introduction-to-wireless-networks/index/":"quizzes/hpbn-introduction-to-wireless-networks--index.json","/book/hpbn/mobile-networks/index/":"quizzes/hpbn-mobile-networks--index.json","/book/hpbn/optimizing-application-delivery/index/":"quizzes/hpbn-optimizing-application-delivery--index.json","/book/hpbn/optimizing-for-mobile-networks/index/":"quizzes/hpbn-optimizing-for-mobile-networks--index.json","/book/hpbn/primer-on-browser-networking/index/":"quizzes/hpbn-primer-on-browser-networking--index.json","/book/hpbn/primer-on-latency-and-bandwidth/index/":"quizzes/hpbn-primer-on-latency-and-bandwidth--index.json","/book/hpbn/primer-on-web-performance/index/":"quizzes/hpbn-primer-on-web-performance--index.json","/book/hpbn/server-sent-events-sse/index/":"quizzes/hpbn-server-sent-events-sse--index.json","/book/hpbn/transport-layer-security-tls/index/":"quizzes/hpbn-transport-layer-security-tls--index.json","/book/hpbn/webrtc/index/":"quizzes/hpbn-webrtc--index.json","/book/hpbn/websocket/index/":"quizzes/hpbn-websocket--index.json","/book/hpbn/wifi/index/":"quizzes/hpbn-wifi--index.json","/book/hpbn/xmlhttprequest/index/":"quizzes/hpbn-xmlhttprequest--index.json","/book/introtcs/lec_00_0_preface/index/":"quizzes/introtcs-lec_00_0_preface--index.json","/book/introtcs/lec_00_1_math_background/index/":"quizzes/introtcs-lec_00_1_math_background--index.json","/book/introtcs/lec_01_introduction/index/":"quizzes/introtcs-lec_01_introduction--index.json","/book/introtcs/lec_02_representation/index/":"quizzes/introtcs-lec_02_representation--index.json","/book/introtcs/lec_03_computation/index/":"quizzes/introtcs-lec_03_computation--index.json","/book/introtcs/lec_03a_computing_every_function/index/":"quizzes/introtcs-lec_03a_computing_every_function--index.json","/book/introtcs/lec_04_code_and_data/index/":"quizzes/introtcs-lec_04_code_and_data--index.json","/book/introtcs/lec_05_infinite/index/":"quizzes/introtcs-lec_05_infinite--index.json","/book/introtcs/lec_06_loops/index/":"quizzes/introtcs-lec_06_loops--index.json","/book/introtcs/lec_07_other_models/index/":"quizzes/introtcs-lec_07_other_models--index.json","/book/introtcs/lec_08_uncomputability/index/":"quizzes/introtcs-lec_08_uncomputability--index.json","/book/introtcs/lec_08a_restricted_models/index/":"quizzes/introtcs-lec_08a_restricted_models--index.json","/book/introtcs/lec_09_godel/index/":"quizzes/introtcs-lec_09_godel--index.json","/book/introtcs/lec_10_efficient_alg/index/":"quizzes/introtcs-lec_10_efficient_alg--index.json","/book/introtcs/lec_11_running_time/index/":"quizzes/introtcs-lec_11_running_time--index.json","/book/introtcs/lec_12_NP/index/":"quizzes/introtcs-lec_12_NP--index.json","/book/introtcs/lec_13_Cook_Levin/index/":"quizzes/introtcs-lec_13_Cook_Levin--index.json","/book/introtcs/lec_14_PvsNP/index/":"quizzes/introtcs-lec_14_PvsNP--index.json","/book/introtcs/lec_15_probability/index/":"quizzes/introtcs-lec_15_probability--index.json","/book/introtcs/lec_16_randomized_alg/index/":"quizzes/introtcs-lec_16_randomized_alg--index.json","/book/introtcs/lec_17_model_rand/index/":"quizzes/introtcs-lec_17_model_rand--index.json","/book/introtcs/lec_19_cryptography/index/":"quizzes/introtcs-lec_19_cryptography--index.json","/book/introtcs/lec_24_proofs/index/":"quizzes/introtcs-lec_24_proofs--index.json","/book/introtcs/lec_26_quantum_computing/index/":"quizzes/introtcs-lec_26_quantum_computing--index.json","/book/introtcs/lec_20_alg_society/index/":"quizzes/introtcs-lec_20_alg_society--index.json","/book/introtcs/lec_14a_space_complexity/index/":"quizzes/introtcs-lec_14a_space_complexity--index.json","/book/kinney/ai-development-setup/agent-communication/":"quizzes/kinney-ai-development-setup--agent-communication.json","/book/kinney/ai-development-setup/agent-teams/":"quizzes/kinney-ai-development-setup--agent-teams.json","/book/kinney/ai-development-setup/agentic-coding-patterns/":"quizzes/kinney-ai-development-setup--agentic-coding-patterns.json","/book/kinney/ai-development-setup/caching-and-cost/":"quizzes/kinney-ai-development-setup--caching-and-cost.json","/book/kinney/ai-development-setup/claude-code-and-codex-together/":"quizzes/kinney-ai-development-setup--claude-code-and-codex-together.json","/book/kinney/ai-development-setup/claude-code-mods/":"quizzes/kinney-ai-development-setup--claude-code-mods.json","/book/kinney/ai-development-setup/committee-review/":"quizzes/kinney-ai-development-setup--committee-review.json","/book/kinney/ai-development-setup/dynamic-workflows/":"quizzes/kinney-ai-development-setup--dynamic-workflows.json","/book/kinney/ai-development-setup/exemplar-skills/":"quizzes/kinney-ai-development-setup--exemplar-skills.json","/book/kinney/ai-development-setup/exemplar-subagents/":"quizzes/kinney-ai-development-setup--exemplar-subagents.json","/book/kinney/ai-development-setup/goals-and-loops-in-practice/":"quizzes/kinney-ai-development-setup--goals-and-loops-in-practice.json","/book/kinney/ai-development-setup/goals-and-loops/":"quizzes/kinney-ai-development-setup--goals-and-loops.json","/book/kinney/ai-development-setup/hooks-in-practice/":"quizzes/kinney-ai-development-setup--hooks-in-practice.json","/book/kinney/ai-development-setup/hooks/":"quizzes/kinney-ai-development-setup--hooks.json","/book/kinney/ai-development-setup/index/":"quizzes/kinney-ai-development-setup--index.json","/book/kinney/ai-development-setup/jev/":"quizzes/kinney-ai-development-setup--jev.json","/book/kinney/ai-development-setup/managing-a-long-session/":"quizzes/kinney-ai-development-setup--managing-a-long-session.json","/book/kinney/ai-development-setup/patterns-for-deciding-what-to-build/":"quizzes/kinney-ai-development-setup--patterns-for-deciding-what-to-build.json","/book/kinney/ai-development-setup/patterns-for-keeping-context-useful/":"quizzes/kinney-ai-development-setup--patterns-for-keeping-context-useful.json","/book/kinney/ai-development-setup/patterns-for-proving-it-works/":"quizzes/kinney-ai-development-setup--patterns-for-proving-it-works.json","/book/kinney/ai-development-setup/patterns-for-running-unattended-work/":"quizzes/kinney-ai-development-setup--patterns-for-running-unattended-work.json","/book/kinney/ai-development-setup/planning-and-task-contracts/":"quizzes/kinney-ai-development-setup--planning-and-task-contracts.json","/book/kinney/ai-development-setup/recovering-a-failing-session/":"quizzes/kinney-ai-development-setup--recovering-a-failing-session.json","/book/kinney/ai-development-setup/routines-and-schedules/":"quizzes/kinney-ai-development-setup--routines-and-schedules.json","/book/kinney/ai-development-setup/running-workflows/":"quizzes/kinney-ai-development-setup--running-workflows.json","/book/kinney/ai-development-setup/sentinels/":"quizzes/kinney-ai-development-setup--sentinels.json","/book/kinney/ai-development-setup/skill-configuration/":"quizzes/kinney-ai-development-setup--skill-configuration.json","/book/kinney/ai-development-setup/skills/":"quizzes/kinney-ai-development-setup--skills.json","/book/kinney/ai-development-setup/subagent-configuration/":"quizzes/kinney-ai-development-setup--subagent-configuration.json","/book/kinney/ai-development-setup/subagents/":"quizzes/kinney-ai-development-setup--subagents.json","/book/kinney/ai-development-setup/the-enforcement-ladder/":"quizzes/kinney-ai-development-setup--the-enforcement-ladder.json","/book/kinney/ai-development-setup/the-ralph-loop/":"quizzes/kinney-ai-development-setup--the-ralph-loop.json","/book/kinney/ai-development-setup/user-and-project-instructions/":"quizzes/kinney-ai-development-setup--user-and-project-instructions.json","/book/kinney/ai-development-setup/verification-and-evidence/":"quizzes/kinney-ai-development-setup--verification-and-evidence.json","/book/kinney/ai-development-setup/where-state-lives/":"quizzes/kinney-ai-development-setup--where-state-lives.json","/book/kinney/ai-development-setup/why-systems/":"quizzes/kinney-ai-development-setup--why-systems.json","/book/kinney/ai-development-setup/worktrees/":"quizzes/kinney-ai-development-setup--worktrees.json","/book/kinney/ai-development-setup/writing-good-hooks/":"quizzes/kinney-ai-development-setup--writing-good-hooks.json","/book/kinney/ai-development/claude-code-and-bash-scripts/":"quizzes/kinney-ai-development--claude-code-and-bash-scripts.json","/book/kinney/ai-development/claude-code-commands/":"quizzes/kinney-ai-development--claude-code-commands.json","/book/kinney/ai-development/claude-code-compaction/":"quizzes/kinney-ai-development--claude-code-compaction.json","/book/kinney/ai-development/claude-code-hook-control-flow/":"quizzes/kinney-ai-development--claude-code-hook-control-flow.json","/book/kinney/ai-development/claude-code-hook-examples/":"quizzes/kinney-ai-development--claude-code-hook-examples.json","/book/kinney/ai-development/claude-code-hooks/":"quizzes/kinney-ai-development--claude-code-hooks.json","/book/kinney/ai-development/claude-code-mcp/":"quizzes/kinney-ai-development--claude-code-mcp.json","/book/kinney/ai-development/claude-code-model-selection/":"quizzes/kinney-ai-development--claude-code-model-selection.json","/book/kinney/ai-development/claude-code-permissions/":"quizzes/kinney-ai-development--claude-code-permissions.json","/book/kinney/ai-development/claude-code-plan-mode/":"quizzes/kinney-ai-development--claude-code-plan-mode.json","/book/kinney/ai-development/claude-code-session-management/":"quizzes/kinney-ai-development--claude-code-session-management.json","/book/kinney/ai-development/claude-code-sub-agents/":"quizzes/kinney-ai-development--claude-code-sub-agents.json","/book/kinney/ai-development/claude-code-thinking/":"quizzes/kinney-ai-development--claude-code-thinking.json","/book/kinney/ai-development/claude-dot-md/":"quizzes/kinney-ai-development--claude-dot-md.json","/book/kinney/ai-development/cost-management/":"quizzes/kinney-ai-development--cost-management.json","/book/kinney/ai-development/cursor-automations/":"quizzes/kinney-ai-development--cursor-automations.json","/book/kinney/ai-development/cursor-background-agents/":"quizzes/kinney-ai-development--cursor-background-agents.json","/book/kinney/ai-development/cursor-bugbot-and-security-review/":"quizzes/kinney-ai-development--cursor-bugbot-and-security-review.json","/book/kinney/ai-development/cursor-checkpoints/":"quizzes/kinney-ai-development--cursor-checkpoints.json","/book/kinney/ai-development/cursor-cli/":"quizzes/kinney-ai-development--cursor-cli.json","/book/kinney/ai-development/cursor-context/":"quizzes/kinney-ai-development--cursor-context.json","/book/kinney/ai-development/cursor-environment-configuration/":"quizzes/kinney-ai-development--cursor-environment-configuration.json","/book/kinney/ai-development/cursor-ghost-mode/":"quizzes/kinney-ai-development--cursor-ghost-mode.json","/book/kinney/ai-development/cursor-hooks/":"quizzes/kinney-ai-development--cursor-hooks.json","/book/kinney/ai-development/cursor-model-selection/":"quizzes/kinney-ai-development--cursor-model-selection.json","/book/kinney/ai-development/cursor-notepads/":"quizzes/kinney-ai-development--cursor-notepads.json","/book/kinney/ai-development/cursor-rules/":"quizzes/kinney-ai-development--cursor-rules.json","/book/kinney/ai-development/cursor-skills/":"quizzes/kinney-ai-development--cursor-skills.json","/book/kinney/ai-development/cursor-subagents/":"quizzes/kinney-ai-development--cursor-subagents.json","/book/kinney/ai-development/gemini-and-gems/":"quizzes/kinney-ai-development--gemini-and-gems.json","/book/kinney/ai-development/git-worktrees/":"quizzes/kinney-ai-development--git-worktrees.json","/book/kinney/ai-development/index/":"quizzes/kinney-ai-development--index.json","/book/kinney/ai-development/installing-claude-code/":"quizzes/kinney-ai-development--installing-claude-code.json","/book/kinney/ai-development/installing-cursor/":"quizzes/kinney-ai-development--installing-cursor.json","/book/kinney/ai-development/integrating-with-github-actions/":"quizzes/kinney-ai-development--integrating-with-github-actions.json","/book/kinney/ai-development/interacting-with-cursor/":"quizzes/kinney-ai-development--interacting-with-cursor.json","/book/kinney/ai-development/mcp-for-claude-code-and-cursor/":"quizzes/kinney-ai-development--mcp-for-claude-code-and-cursor.json","/book/kinney/ai-development/mcp/":"quizzes/kinney-ai-development--mcp.json","/book/kinney/ai-development/notebooklm/":"quizzes/kinney-ai-development--notebooklm.json","/book/kinney/ai-development/openai-codex/":"quizzes/kinney-ai-development--openai-codex.json","/book/kinney/ai-development/plan-implement-verify/":"quizzes/kinney-ai-development--plan-implement-verify.json","/book/kinney/ai-development/referencing-files-in-claude-code/":"quizzes/kinney-ai-development--referencing-files-in-claude-code.json","/book/kinney/ai-development/subagent-anti-patterns/":"quizzes/kinney-ai-development--subagent-anti-patterns.json","/book/kinney/ai-development/test-driven-development-with-claude/":"quizzes/kinney-ai-development--test-driven-development-with-claude.json","/book/kinney/aws/ab-testing-at-the-edge/":"quizzes/kinney-aws--ab-testing-at-the-edge.json","/book/kinney/aws/accessing-secrets-from-lambda/":"quizzes/kinney-aws--accessing-secrets-from-lambda.json","/book/kinney/aws/acm-certificate-exercise/":"quizzes/kinney-aws--acm-certificate-exercise.json","/book/kinney/aws/acm-certificate-solution/":"quizzes/kinney-aws--acm-certificate-solution.json","/book/kinney/aws/alias-records-vs-cname-records/":"quizzes/kinney-aws--alias-records-vs-cname-records.json","/book/kinney/aws/api-gateway-authentication/":"quizzes/kinney-aws--api-gateway-authentication.json","/book/kinney/aws/api-gateway-cors-configuration/":"quizzes/kinney-aws--api-gateway-cors-configuration.json","/book/kinney/aws/api-gateway-lambda-exercise/":"quizzes/kinney-aws--api-gateway-lambda-exercise.json","/book/kinney/aws/api-gateway-lambda-solution/":"quizzes/kinney-aws--api-gateway-lambda-solution.json","/book/kinney/aws/api-gateway-stages-and-custom-domains/":"quizzes/kinney-aws--api-gateway-stages-and-custom-domains.json","/book/kinney/aws/attaching-an-ssl-certificate/":"quizzes/kinney-aws--attaching-an-ssl-certificate.json","/book/kinney/aws/automating-deploys-with-aws-cli/":"quizzes/kinney-aws--automating-deploys-with-aws-cli.json","/book/kinney/aws/bucket-policies-and-public-access/":"quizzes/kinney-aws--bucket-policies-and-public-access.json","/book/kinney/aws/cache-behaviors-and-invalidations/":"quizzes/kinney-aws--cache-behaviors-and-invalidations.json","/book/kinney/aws/certificate-renewal-and-us-east-1/":"quizzes/kinney-aws--certificate-renewal-and-us-east-1.json","/book/kinney/aws/cicd-with-github-actions/":"quizzes/kinney-aws--cicd-with-github-actions.json","/book/kinney/aws/cleanup-and-teardown/":"quizzes/kinney-aws--cleanup-and-teardown.json","/book/kinney/aws/cloudfront-distribution-exercise/":"quizzes/kinney-aws--cloudfront-distribution-exercise.json","/book/kinney/aws/cloudfront-distribution-solution/":"quizzes/kinney-aws--cloudfront-distribution-solution.json","/book/kinney/aws/cloudfront-function-exercise/":"quizzes/kinney-aws--cloudfront-function-exercise.json","/book/kinney/aws/cloudfront-function-solution/":"quizzes/kinney-aws--cloudfront-function-solution.json","/book/kinney/aws/cloudfront-headers-cors-and-security/":"quizzes/kinney-aws--cloudfront-headers-cors-and-security.json","/book/kinney/aws/cloudwatch-alarms-and-sns/":"quizzes/kinney-aws--cloudwatch-alarms-and-sns.json","/book/kinney/aws/cloudwatch-alarms-exercise/":"quizzes/kinney-aws--cloudwatch-alarms-exercise.json","/book/kinney/aws/cloudwatch-alarms-solution/":"quizzes/kinney-aws--cloudwatch-alarms-solution.json","/book/kinney/aws/cloudwatch-log-groups-and-structured-logging/":"quizzes/kinney-aws--cloudwatch-log-groups-and-structured-logging.json","/book/kinney/aws/cloudwatch-metrics-and-dashboards/":"quizzes/kinney-aws--cloudwatch-metrics-and-dashboards.json","/book/kinney/aws/connecting-api-gateway-to-lambda/":"quizzes/kinney-aws--connecting-api-gateway-to-lambda.json","/book/kinney/aws/connecting-dynamodb-to-lambda/":"quizzes/kinney-aws--connecting-dynamodb-to-lambda.json","/book/kinney/aws/cost-monitoring-and-budget-alarms/":"quizzes/kinney-aws--cost-monitoring-and-budget-alarms.json","/book/kinney/aws/creating-a-cloudfront-distribution/":"quizzes/kinney-aws--creating-a-cloudfront-distribution.json","/book/kinney/aws/creating-an-http-api/":"quizzes/kinney-aws--creating-an-http-api.json","/book/kinney/aws/creating-and-configuring-a-bucket/":"quizzes/kinney-aws--creating-and-configuring-a-bucket.json","/book/kinney/aws/creating-and-securing-an-aws-account/":"quizzes/kinney-aws--creating-and-securing-an-aws-account.json","/book/kinney/aws/custom-error-pages-and-spa-routing/":"quizzes/kinney-aws--custom-error-pages-and-spa-routing.json","/book/kinney/aws/deploying-and-testing-a-lambda-function/":"quizzes/kinney-aws--deploying-and-testing-a-lambda-function.json","/book/kinney/aws/deploying-scratch-lab/":"quizzes/kinney-aws--deploying-scratch-lab.json","/book/kinney/aws/dns-for-frontend-engineers/":"quizzes/kinney-aws--dns-for-frontend-engineers.json","/book/kinney/aws/dns-validation-vs-email-validation/":"quizzes/kinney-aws--dns-validation-vs-email-validation.json","/book/kinney/aws/dynamodb-lambda-exercise/":"quizzes/kinney-aws--dynamodb-lambda-exercise.json","/book/kinney/aws/dynamodb-lambda-solution/":"quizzes/kinney-aws--dynamodb-lambda-solution.json","/book/kinney/aws/dynamodb-querying-and-scanning/":"quizzes/kinney-aws--dynamodb-querying-and-scanning.json","/book/kinney/aws/dynamodb-reading-and-writing-data/":"quizzes/kinney-aws--dynamodb-reading-and-writing-data.json","/book/kinney/aws/dynamodb-tables-and-keys/":"quizzes/kinney-aws--dynamodb-tables-and-keys.json","/book/kinney/aws/edge-compute-comparison/":"quizzes/kinney-aws--edge-compute-comparison.json","/book/kinney/aws/edge-function-debugging-and-limitations/":"quizzes/kinney-aws--edge-function-debugging-and-limitations.json","/book/kinney/aws/edge-function-use-cases/":"quizzes/kinney-aws--edge-function-use-cases.json","/book/kinney/aws/end-to-end-scratch-lab-api-exercise/":"quizzes/kinney-aws--end-to-end-scratch-lab-api-exercise.json","/book/kinney/aws/end-to-end-scratch-lab-api-solution/":"quizzes/kinney-aws--end-to-end-scratch-lab-api-solution.json","/book/kinney/aws/full-static-pipeline/":"quizzes/kinney-aws--full-static-pipeline.json","/book/kinney/aws/hosted-zones-and-record-types/":"quizzes/kinney-aws--hosted-zones-and-record-types.json","/book/kinney/aws/iam-mental-model/":"quizzes/kinney-aws--iam-mental-model.json","/book/kinney/aws/iam-policy-exercise/":"quizzes/kinney-aws--iam-policy-exercise.json","/book/kinney/aws/iam-policy-solution/":"quizzes/kinney-aws--iam-policy-solution.json","/book/kinney/aws/index/":"quizzes/kinney-aws--index.json","/book/kinney/aws/infrastructure-as-code-and-cdk/":"quizzes/kinney-aws--infrastructure-as-code-and-cdk.json","/book/kinney/aws/lambda-cold-starts-and-performance/":"quizzes/kinney-aws--lambda-cold-starts-and-performance.json","/book/kinney/aws/lambda-environment-variables/":"quizzes/kinney-aws--lambda-environment-variables.json","/book/kinney/aws/lambda-execution-roles-and-permissions/":"quizzes/kinney-aws--lambda-execution-roles-and-permissions.json","/book/kinney/aws/lambda-function-exercise/":"quizzes/kinney-aws--lambda-function-exercise.json","/book/kinney/aws/lambda-function-solution/":"quizzes/kinney-aws--lambda-function-solution.json","/book/kinney/aws/origin-access-control-for-s3/":"quizzes/kinney-aws--origin-access-control-for-s3.json","/book/kinney/aws/parameter-store-hierarchical-configuration/":"quizzes/kinney-aws--parameter-store-hierarchical-configuration.json","/book/kinney/aws/parameter-store-vs-secrets-manager/":"quizzes/kinney-aws--parameter-store-vs-secrets-manager.json","/book/kinney/aws/pointing-a-domain-to-cloudfront/":"quizzes/kinney-aws--pointing-a-domain-to-cloudfront.json","/book/kinney/aws/principle-of-least-privilege/":"quizzes/kinney-aws--principle-of-least-privilege.json","/book/kinney/aws/registering-and-transferring-domains/":"quizzes/kinney-aws--registering-and-transferring-domains.json","/book/kinney/aws/request-and-response-mapping/":"quizzes/kinney-aws--request-and-response-mapping.json","/book/kinney/aws/requesting-a-certificate-in-acm/":"quizzes/kinney-aws--requesting-a-certificate-in-acm.json","/book/kinney/aws/rest-apis-vs-http-apis/":"quizzes/kinney-aws--rest-apis-vs-http-apis.json","/book/kinney/aws/route-53-dns-exercise/":"quizzes/kinney-aws--route-53-dns-exercise.json","/book/kinney/aws/route-53-dns-solution/":"quizzes/kinney-aws--route-53-dns-solution.json","/book/kinney/aws/s3-sdk-examples/":"quizzes/kinney-aws--s3-sdk-examples.json","/book/kinney/aws/s3-static-site-exercise/":"quizzes/kinney-aws--s3-static-site-exercise.json","/book/kinney/aws/s3-static-site-solution/":"quizzes/kinney-aws--s3-static-site-solution.json","/book/kinney/aws/s3-versioning-lifecycle-and-cost/":"quizzes/kinney-aws--s3-versioning-lifecycle-and-cost.json","/book/kinney/aws/secrets-in-lambda-exercise/":"quizzes/kinney-aws--secrets-in-lambda-exercise.json","/book/kinney/aws/secrets-in-lambda-solution/":"quizzes/kinney-aws--secrets-in-lambda-solution.json","/book/kinney/aws/secrets-manager-rotation-and-encryption/":"quizzes/kinney-aws--secrets-manager-rotation-and-encryption.json","/book/kinney/aws/security-review-checklist/":"quizzes/kinney-aws--security-review-checklist.json","/book/kinney/aws/setting-up-the-aws-cli/":"quizzes/kinney-aws--setting-up-the-aws-cli.json","/book/kinney/aws/spa-status-codes-with-lambda-edge/":"quizzes/kinney-aws--spa-status-codes-with-lambda-edge.json","/book/kinney/aws/static-site-deployment-exercise/":"quizzes/kinney-aws--static-site-deployment-exercise.json","/book/kinney/aws/static-site-deployment-solution/":"quizzes/kinney-aws--static-site-deployment-solution.json","/book/kinney/aws/static-website-hosting-on-s3/":"quizzes/kinney-aws--static-website-hosting-on-s3.json","/book/kinney/aws/the-problem-with-hardcoded-secrets/":"quizzes/kinney-aws--the-problem-with-hardcoded-secrets.json","/book/kinney/aws/tracing-requests-across-services/":"quizzes/kinney-aws--tracing-requests-across-services.json","/book/kinney/aws/uploading-and-organizing-files/":"quizzes/kinney-aws--uploading-and-organizing-files.json","/book/kinney/aws/what-is-a-cdn/":"quizzes/kinney-aws--what-is-a-cdn.json","/book/kinney/aws/what-is-cloudwatch/":"quizzes/kinney-aws--what-is-cloudwatch.json","/book/kinney/aws/what-is-dynamodb/":"quizzes/kinney-aws--what-is-dynamodb.json","/book/kinney/aws/what-is-lambda/":"quizzes/kinney-aws--what-is-lambda.json","/book/kinney/aws/what-is-s3/":"quizzes/kinney-aws--what-is-s3.json","/book/kinney/aws/whats-next-services-youll-eventually-need/":"quizzes/kinney-aws--whats-next-services-youll-eventually-need.json","/book/kinney/aws/why-https-matters/":"quizzes/kinney-aws--why-https-matters.json","/book/kinney/aws/wildcard-certificates-and-multiple-domains/":"quizzes/kinney-aws--wildcard-certificates-and-multiple-domains.json","/book/kinney/aws/writing-a-cloudfront-function/":"quizzes/kinney-aws--writing-a-cloudfront-function.json","/book/kinney/aws/writing-a-lambda-at-edge-function/":"quizzes/kinney-aws--writing-a-lambda-at-edge-function.json","/book/kinney/aws/writing-a-lambda-handler/":"quizzes/kinney-aws--writing-a-lambda-handler.json","/book/kinney/aws/writing-your-first-iam-policy/":"quizzes/kinney-aws--writing-your-first-iam-policy.json","/book/kinney/enterprise-ui/ai-integration-patterns/":"quizzes/kinney-enterprise-ui--ai-integration-patterns.json","/book/kinney/enterprise-ui/api-contract-testing/":"quizzes/kinney-enterprise-ui--api-contract-testing.json","/book/kinney/enterprise-ui/architectural-linting-exercise/":"quizzes/kinney-enterprise-ui--architectural-linting-exercise.json","/book/kinney/enterprise-ui/authentication-and-authorization/":"quizzes/kinney-enterprise-ui--authentication-and-authorization.json","/book/kinney/enterprise-ui/backends-for-frontends/":"quizzes/kinney-enterprise-ui--backends-for-frontends.json","/book/kinney/enterprise-ui/broadcast-channel/":"quizzes/kinney-enterprise-ui--broadcast-channel.json","/book/kinney/enterprise-ui/build-time-composition-exercise/":"quizzes/kinney-enterprise-ui--build-time-composition-exercise.json","/book/kinney/enterprise-ui/build-time-microfrontends/":"quizzes/kinney-enterprise-ui--build-time-microfrontends.json","/book/kinney/enterprise-ui/cicd-pipeline-exercise/":"quizzes/kinney-enterprise-ui--cicd-pipeline-exercise.json","/book/kinney/enterprise-ui/codemods-at-scale/":"quizzes/kinney-enterprise-ui--codemods-at-scale.json","/book/kinney/enterprise-ui/comlink/":"quizzes/kinney-enterprise-ui--comlink.json","/book/kinney/enterprise-ui/dependency-management/":"quizzes/kinney-enterprise-ui--dependency-management.json","/book/kinney/enterprise-ui/deployment-and-release-patterns/":"quizzes/kinney-enterprise-ui--deployment-and-release-patterns.json","/book/kinney/enterprise-ui/design-system-governance-exercise/":"quizzes/kinney-enterprise-ui--design-system-governance-exercise.json","/book/kinney/enterprise-ui/design-system-governance/":"quizzes/kinney-enterprise-ui--design-system-governance.json","/book/kinney/enterprise-ui/design-systems-across-microfrontends/":"quizzes/kinney-enterprise-ui--design-systems-across-microfrontends.json","/book/kinney/enterprise-ui/error-boundaries-and-federation/":"quizzes/kinney-enterprise-ui--error-boundaries-and-federation.json","/book/kinney/enterprise-ui/framework-migration-patterns/":"quizzes/kinney-enterprise-ui--framework-migration-patterns.json","/book/kinney/enterprise-ui/frontend-security/":"quizzes/kinney-enterprise-ui--frontend-security.json","/book/kinney/enterprise-ui/github-actions/":"quizzes/kinney-enterprise-ui--github-actions.json","/book/kinney/enterprise-ui/husky-and-lint-staged/":"quizzes/kinney-enterprise-ui--husky-and-lint-staged.json","/book/kinney/enterprise-ui/index/":"quizzes/kinney-enterprise-ui--index.json","/book/kinney/enterprise-ui/island-architecture/":"quizzes/kinney-enterprise-ui--island-architecture.json","/book/kinney/enterprise-ui/maintaining-a-design-system/":"quizzes/kinney-enterprise-ui--maintaining-a-design-system.json","/book/kinney/enterprise-ui/mock-service-worker/":"quizzes/kinney-enterprise-ui--mock-service-worker.json","/book/kinney/enterprise-ui/module-federation/":"quizzes/kinney-enterprise-ui--module-federation.json","/book/kinney/enterprise-ui/monoliths-microfrontends-and-monorepos/":"quizzes/kinney-enterprise-ui--monoliths-microfrontends-and-monorepos.json","/book/kinney/enterprise-ui/monorepo-setup-exercise/":"quizzes/kinney-enterprise-ui--monorepo-setup-exercise.json","/book/kinney/enterprise-ui/nanostores/":"quizzes/kinney-enterprise-ui--nanostores.json","/book/kinney/enterprise-ui/observability/":"quizzes/kinney-enterprise-ui--observability.json","/book/kinney/enterprise-ui/organizational-patterns-and-team-topology/":"quizzes/kinney-enterprise-ui--organizational-patterns-and-team-topology.json","/book/kinney/enterprise-ui/performance-at-scale/":"quizzes/kinney-enterprise-ui--performance-at-scale.json","/book/kinney/enterprise-ui/performance-budgets/":"quizzes/kinney-enterprise-ui--performance-budgets.json","/book/kinney/enterprise-ui/rsbuild-configuration/":"quizzes/kinney-enterprise-ui--rsbuild-configuration.json","/book/kinney/enterprise-ui/rspack-webpack-and-vite/":"quizzes/kinney-enterprise-ui--rspack-webpack-and-vite.json","/book/kinney/enterprise-ui/runtime-composition-exercise/":"quizzes/kinney-enterprise-ui--runtime-composition-exercise.json","/book/kinney/enterprise-ui/scaling-typescript/":"quizzes/kinney-enterprise-ui--scaling-typescript.json","/book/kinney/enterprise-ui/server-components-and-streaming/":"quizzes/kinney-enterprise-ui--server-components-and-streaming.json","/book/kinney/enterprise-ui/server-rendering-across-frameworks/":"quizzes/kinney-enterprise-ui--server-rendering-across-frameworks.json","/book/kinney/enterprise-ui/standalone-remotes/":"quizzes/kinney-enterprise-ui--standalone-remotes.json","/book/kinney/enterprise-ui/strangler-fig-and-codemods-exercise/":"quizzes/kinney-enterprise-ui--strangler-fig-and-codemods-exercise.json","/book/kinney/enterprise-ui/strangler-fig-introduction/":"quizzes/kinney-enterprise-ui--strangler-fig-introduction.json","/book/kinney/enterprise-ui/streaming-and-suspense-exercise/":"quizzes/kinney-enterprise-ui--streaming-and-suspense-exercise.json","/book/kinney/enterprise-ui/testing-at-scale/":"quizzes/kinney-enterprise-ui--testing-at-scale.json","/book/kinney/enterprise-ui/testing-strategies-exercise/":"quizzes/kinney-enterprise-ui--testing-strategies-exercise.json","/book/kinney/enterprise-ui/turborepo-versus-nx/":"quizzes/kinney-enterprise-ui--turborepo-versus-nx.json","/book/kinney/enterprise-ui/turborepo/":"quizzes/kinney-enterprise-ui--turborepo.json","/book/kinney/enterprise-ui/typescript-references-exercise/":"quizzes/kinney-enterprise-ui--typescript-references-exercise.json","/book/kinney/enterprise-ui/versioning-and-release-management/":"quizzes/kinney-enterprise-ui--versioning-and-release-management.json","/book/kinney/enterprise-ui/workspace-package-managers/":"quizzes/kinney-enterprise-ui--workspace-package-managers.json","/book/kinney/enterprise-ui/writing-eslint-rules/":"quizzes/kinney-enterprise-ui--writing-eslint-rules.json","/book/kinney/figma/adding-a-dark-theme-to-the-button/":"quizzes/kinney-figma--adding-a-dark-theme-to-the-button.json","/book/kinney/figma/aligning-objects/":"quizzes/kinney-figma--aligning-objects.json","/book/kinney/figma/auto-layout/":"quizzes/kinney-figma--auto-layout.json","/book/kinney/figma/building-a-checkbox-component/":"quizzes/kinney-figma--building-a-checkbox-component.json","/book/kinney/figma/component-properties/":"quizzes/kinney-figma--component-properties.json","/book/kinney/figma/components/":"quizzes/kinney-figma--components.json","/book/kinney/figma/constraints/":"quizzes/kinney-figma--constraints.json","/book/kinney/figma/creating-a-button-component/":"quizzes/kinney-figma--creating-a-button-component.json","/book/kinney/figma/creating-a-callout-component/":"quizzes/kinney-figma--creating-a-callout-component.json","/book/kinney/figma/cropped-grid-components/":"quizzes/kinney-figma--cropped-grid-components.json","/book/kinney/figma/dev-mode/":"quizzes/kinney-figma--dev-mode.json","/book/kinney/figma/generating-a-color-palette/":"quizzes/kinney-figma--generating-a-color-palette.json","/book/kinney/figma/generating-an-icon-library/":"quizzes/kinney-figma--generating-an-icon-library.json","/book/kinney/figma/getting-started/":"quizzes/kinney-figma--getting-started.json","/book/kinney/figma/index/":"quizzes/kinney-figma--index.json","/book/kinney/figma/interactive-components/":"quizzes/kinney-figma--interactive-components.json","/book/kinney/figma/layers/":"quizzes/kinney-figma--layers.json","/book/kinney/figma/layout-grids/":"quizzes/kinney-figma--layout-grids.json","/book/kinney/figma/libraries/":"quizzes/kinney-figma--libraries.json","/book/kinney/figma/number-variable-tokens/":"quizzes/kinney-figma--number-variable-tokens.json","/book/kinney/figma/placeholder-components/":"quizzes/kinney-figma--placeholder-components.json","/book/kinney/figma/prototyping/":"quizzes/kinney-figma--prototyping.json","/book/kinney/figma/publishing-figma-libraries/":"quizzes/kinney-figma--publishing-figma-libraries.json","/book/kinney/figma/selecting-and-inspecting/":"quizzes/kinney-figma--selecting-and-inspecting.json","/book/kinney/figma/semantic-colors/":"quizzes/kinney-figma--semantic-colors.json","/book/kinney/figma/styles-vs-variables/":"quizzes/kinney-figma--styles-vs-variables.json","/book/kinney/figma/styles/":"quizzes/kinney-figma--styles.json","/book/kinney/figma/typography/":"quizzes/kinney-figma--typography.json","/book/kinney/figma/variables-variants-responsive-text/":"quizzes/kinney-figma--variables-variants-responsive-text.json","/book/kinney/figma/variables/":"quizzes/kinney-figma--variables.json","/book/kinney/figma/variants/":"quizzes/kinney-figma--variants.json","/book/kinney/full-stack-typescript/adding-client-side-validation/":"quizzes/kinney-full-stack-typescript--adding-client-side-validation.json","/book/kinney/full-stack-typescript/adding-types-to-express-responses/":"quizzes/kinney-full-stack-typescript--adding-types-to-express-responses.json","/book/kinney/full-stack-typescript/adding-types-to-express/":"quizzes/kinney-full-stack-typescript--adding-types-to-express.json","/book/kinney/full-stack-typescript/advanced-schema-design-with-zod/":"quizzes/kinney-full-stack-typescript--advanced-schema-design-with-zod.json","/book/kinney/full-stack-typescript/advanced-types-with-zod/":"quizzes/kinney-full-stack-typescript--advanced-types-with-zod.json","/book/kinney/full-stack-typescript/branded-types-express/":"quizzes/kinney-full-stack-typescript--branded-types-express.json","/book/kinney/full-stack-typescript/class-validator-class-transformer-express/":"quizzes/kinney-full-stack-typescript--class-validator-class-transformer-express.json","/book/kinney/full-stack-typescript/custom-data-transformers-with-trpc/":"quizzes/kinney-full-stack-typescript--custom-data-transformers-with-trpc.json","/book/kinney/full-stack-typescript/express-zod-api/":"quizzes/kinney-full-stack-typescript--express-zod-api.json","/book/kinney/full-stack-typescript/express-zod-params/":"quizzes/kinney-full-stack-typescript--express-zod-params.json","/book/kinney/full-stack-typescript/generating-open-api-from-express/":"quizzes/kinney-full-stack-typescript--generating-open-api-from-express.json","/book/kinney/full-stack-typescript/generating-types-from-open-api/":"quizzes/kinney-full-stack-typescript--generating-types-from-open-api.json","/book/kinney/full-stack-typescript/generating-zod-openapi/":"quizzes/kinney-full-stack-typescript--generating-zod-openapi.json","/book/kinney/full-stack-typescript/global-error-types-express/":"quizzes/kinney-full-stack-typescript--global-error-types-express.json","/book/kinney/full-stack-typescript/index/":"quizzes/kinney-full-stack-typescript--index.json","/book/kinney/full-stack-typescript/input-validation-with-zod/":"quizzes/kinney-full-stack-typescript--input-validation-with-zod.json","/book/kinney/full-stack-typescript/introduction-to-zod/":"quizzes/kinney-full-stack-typescript--introduction-to-zod.json","/book/kinney/full-stack-typescript/middleware-auth-logging-for-trpc/":"quizzes/kinney-full-stack-typescript--middleware-auth-logging-for-trpc.json","/book/kinney/full-stack-typescript/open-api-swagger-express/":"quizzes/kinney-full-stack-typescript--open-api-swagger-express.json","/book/kinney/full-stack-typescript/prisma-trpc/":"quizzes/kinney-full-stack-typescript--prisma-trpc.json","/book/kinney/full-stack-typescript/refining-types-with-zod/":"quizzes/kinney-full-stack-typescript--refining-types-with-zod.json","/book/kinney/full-stack-typescript/structuring-zod-schemas-efficiently/":"quizzes/kinney-full-stack-typescript--structuring-zod-schemas-efficiently.json","/book/kinney/full-stack-typescript/subscriptions-with-trpc/":"quizzes/kinney-full-stack-typescript--subscriptions-with-trpc.json","/book/kinney/full-stack-typescript/testing-and-debugging-trpc/":"quizzes/kinney-full-stack-typescript--testing-and-debugging-trpc.json","/book/kinney/full-stack-typescript/testing-with-zod-and-express/":"quizzes/kinney-full-stack-typescript--testing-with-zod-and-express.json","/book/kinney/full-stack-typescript/testing-zod-schema/":"quizzes/kinney-full-stack-typescript--testing-zod-schema.json","/book/kinney/full-stack-typescript/transforms-and-coercion-with-zod/":"quizzes/kinney-full-stack-typescript--transforms-and-coercion-with-zod.json","/book/kinney/full-stack-typescript/trpc-on-the-client/":"quizzes/kinney-full-stack-typescript--trpc-on-the-client.json","/book/kinney/full-stack-typescript/trpc-on-the-server/":"quizzes/kinney-full-stack-typescript--trpc-on-the-server.json","/book/kinney/full-stack-typescript/type-branding-with-zod/":"quizzes/kinney-full-stack-typescript--type-branding-with-zod.json","/book/kinney/full-stack-typescript/type-guards-vs-schema-validation/":"quizzes/kinney-full-stack-typescript--type-guards-vs-schema-validation.json","/book/kinney/full-stack-typescript/type-safe-asynchronous-route-handlers-with-express/":"quizzes/kinney-full-stack-typescript--type-safe-asynchronous-route-handlers-with-express.json","/book/kinney/full-stack-typescript/type-safe-middleware-with-express/":"quizzes/kinney-full-stack-typescript--type-safe-middleware-with-express.json","/book/kinney/full-stack-typescript/type-safe-route-registration-with-express/":"quizzes/kinney-full-stack-typescript--type-safe-route-registration-with-express.json","/book/kinney/full-stack-typescript/type-safe-routes-in-express/":"quizzes/kinney-full-stack-typescript--type-safe-routes-in-express.json","/book/kinney/full-stack-typescript/type-safety-vs-runtime-validation/":"quizzes/kinney-full-stack-typescript--type-safety-vs-runtime-validation.json","/book/kinney/full-stack-typescript/type-stripping/":"quizzes/kinney-full-stack-typescript--type-stripping.json","/book/kinney/full-stack-typescript/typed-error-middleware-with-express/":"quizzes/kinney-full-stack-typescript--typed-error-middleware-with-express.json","/book/kinney/full-stack-typescript/typesafe-database-with-prisma/":"quizzes/kinney-full-stack-typescript--typesafe-database-with-prisma.json","/book/kinney/full-stack-typescript/typescript-configuration-best-practices/":"quizzes/kinney-full-stack-typescript--typescript-configuration-best-practices.json","/book/kinney/full-stack-typescript/typing-express-with-zod-walkthrough/":"quizzes/kinney-full-stack-typescript--typing-express-with-zod-walkthrough.json","/book/kinney/full-stack-typescript/typing-headers-and-cookies-in-express/":"quizzes/kinney-full-stack-typescript--typing-headers-and-cookies-in-express.json","/book/kinney/full-stack-typescript/using-zod-with-express/":"quizzes/kinney-full-stack-typescript--using-zod-with-express.json","/book/kinney/full-stack-typescript/validating-query-and-path-parameters/":"quizzes/kinney-full-stack-typescript--validating-query-and-path-parameters.json","/book/kinney/full-stack-typescript/validating-schema-with-middleware/":"quizzes/kinney-full-stack-typescript--validating-schema-with-middleware.json","/book/kinney/full-stack-typescript/validating-the-data-layer/":"quizzes/kinney-full-stack-typescript--validating-the-data-layer.json","/book/kinney/full-stack-typescript/validating-your-api-openapi/":"quizzes/kinney-full-stack-typescript--validating-your-api-openapi.json","/book/kinney/full-stack-typescript/validating-zod-schema-exercises/":"quizzes/kinney-full-stack-typescript--validating-zod-schema-exercises.json","/book/kinney/full-stack-typescript/validating-zod-schemas-solution/":"quizzes/kinney-full-stack-typescript--validating-zod-schemas-solution.json","/book/kinney/full-stack-typescript/what-is-trpc/":"quizzes/kinney-full-stack-typescript--what-is-trpc.json","/book/kinney/full-stack-typescript/working-backwards-from-types-with-zod/":"quizzes/kinney-full-stack-typescript--working-backwards-from-types-with-zod.json","/book/kinney/full-stack-typescript/zod-best-practices/":"quizzes/kinney-full-stack-typescript--zod-best-practices.json","/book/kinney/full-stack-typescript/zod-schemas-from-prisma/":"quizzes/kinney-full-stack-typescript--zod-schemas-from-prisma.json","/book/kinney/full-stack-typescript/zod-to-open-api/":"quizzes/kinney-full-stack-typescript--zod-to-open-api.json","/book/kinney/openclaw/acpx-runtime-plugin/":"quizzes/kinney-openclaw--acpx-runtime-plugin.json","/book/kinney/openclaw/adding-telegram-as-a-channel/":"quizzes/kinney-openclaw--adding-telegram-as-a-channel.json","/book/kinney/openclaw/automation-ideas/":"quizzes/kinney-openclaw--automation-ideas.json","/book/kinney/openclaw/browser-setup-and-use/":"quizzes/kinney-openclaw--browser-setup-and-use.json","/book/kinney/openclaw/choosing-a-dm-policy/":"quizzes/kinney-openclaw--choosing-a-dm-policy.json","/book/kinney/openclaw/choosing-an-orchestration-tool/":"quizzes/kinney-openclaw--choosing-an-orchestration-tool.json","/book/kinney/openclaw/configuring-your-openclaw/":"quizzes/kinney-openclaw--configuring-your-openclaw.json","/book/kinney/openclaw/connecting-a-remote-node/":"quizzes/kinney-openclaw--connecting-a-remote-node.json","/book/kinney/openclaw/connecting-securely-with-tailscale/":"quizzes/kinney-openclaw--connecting-securely-with-tailscale.json","/book/kinney/openclaw/demonstrating-openclaw-memory/":"quizzes/kinney-openclaw--demonstrating-openclaw-memory.json","/book/kinney/openclaw/gmail-and-google-calendar-integration/":"quizzes/kinney-openclaw--gmail-and-google-calendar-integration.json","/book/kinney/openclaw/index/":"quizzes/kinney-openclaw--index.json","/book/kinney/openclaw/installation/":"quizzes/kinney-openclaw--installation.json","/book/kinney/openclaw/llm-task/":"quizzes/kinney-openclaw--llm-task.json","/book/kinney/openclaw/lobster-workflows/":"quizzes/kinney-openclaw--lobster-workflows.json","/book/kinney/openclaw/openclaw-browser-prompts/":"quizzes/kinney-openclaw--openclaw-browser-prompts.json","/book/kinney/openclaw/openclaw-setup/":"quizzes/kinney-openclaw--openclaw-setup.json","/book/kinney/openclaw/running-openclaw-on-railway-with-tailscale/":"quizzes/kinney-openclaw--running-openclaw-on-railway-with-tailscale.json","/book/kinney/openclaw/security-and-approvals/":"quizzes/kinney-openclaw--security-and-approvals.json","/book/kinney/openclaw/skills-and-clawhub/":"quizzes/kinney-openclaw--skills-and-clawhub.json","/book/kinney/openclaw/subagents-and-orchestration/":"quizzes/kinney-openclaw--subagents-and-orchestration.json","/book/kinney/openclaw/swarms/":"quizzes/kinney-openclaw--swarms.json","/book/kinney/openclaw/syncing-cookies-to-a-remote-gateway/":"quizzes/kinney-openclaw--syncing-cookies-to-a-remote-gateway.json","/book/kinney/python-ai/attention-and-pipeline-checklist/":"quizzes/kinney-python-ai--attention-and-pipeline-checklist.json","/book/kinney/python-ai/attention-mechanism/":"quizzes/kinney-python-ai--attention-mechanism.json","/book/kinney/python-ai/decoders/":"quizzes/kinney-python-ai--decoders.json","/book/kinney/python-ai/dreambooth/":"quizzes/kinney-python-ai--dreambooth.json","/book/kinney/python-ai/fine-tuning/":"quizzes/kinney-python-ai--fine-tuning.json","/book/kinney/python-ai/hugging-face-pipeline-tasks/":"quizzes/kinney-python-ai--hugging-face-pipeline-tasks.json","/book/kinney/python-ai/image-generation/":"quizzes/kinney-python-ai--image-generation.json","/book/kinney/python-ai/image-to-image/":"quizzes/kinney-python-ai--image-to-image.json","/book/kinney/python-ai/index/":"quizzes/kinney-python-ai--index.json","/book/kinney/python-ai/installing-hugging-face/":"quizzes/kinney-python-ai--installing-hugging-face.json","/book/kinney/python-ai/pipeline-basics/":"quizzes/kinney-python-ai--pipeline-basics.json","/book/kinney/python-ai/tokenization/":"quizzes/kinney-python-ai--tokenization.json","/book/kinney/python-ai/what-is-hugging-face/":"quizzes/kinney-python-ai--what-is-hugging-face.json","/book/kinney/react-performance/animation-performance-advanced/":"quizzes/kinney-react-performance--animation-performance-advanced.json","/book/kinney/react-performance/animation-performance/":"quizzes/kinney-react-performance--animation-performance.json","/book/kinney/react-performance/apollo-client-optimization/":"quizzes/kinney-react-performance--apollo-client-optimization.json","/book/kinney/react-performance/avoiding-over-memoization/":"quizzes/kinney-react-performance--avoiding-over-memoization.json","/book/kinney/react-performance/avoiding-unnecessary-dependencies/":"quizzes/kinney-react-performance--avoiding-unnecessary-dependencies.json","/book/kinney/react-performance/bundle-analysis-deep-dive/":"quizzes/kinney-react-performance--bundle-analysis-deep-dive.json","/book/kinney/react-performance/cdn-caching-immutable-assets/":"quizzes/kinney-react-performance--cdn-caching-immutable-assets.json","/book/kinney/react-performance/code-splitting-and-lazy-loading/":"quizzes/kinney-react-performance--code-splitting-and-lazy-loading.json","/book/kinney/react-performance/colocation-of-state/":"quizzes/kinney-react-performance--colocation-of-state.json","/book/kinney/react-performance/component-granularity-splitting/":"quizzes/kinney-react-performance--component-granularity-splitting.json","/book/kinney/react-performance/concurrent-react-scheduling/":"quizzes/kinney-react-performance--concurrent-react-scheduling.json","/book/kinney/react-performance/context-api-performance-pitfalls/":"quizzes/kinney-react-performance--context-api-performance-pitfalls.json","/book/kinney/react-performance/core-web-vitals-for-react/":"quizzes/kinney-react-performance--core-web-vitals-for-react.json","/book/kinney/react-performance/custom-equality-checks-areequal/":"quizzes/kinney-react-performance--custom-equality-checks-areequal.json","/book/kinney/react-performance/debugging-performance-issues/":"quizzes/kinney-react-performance--debugging-performance-issues.json","/book/kinney/react-performance/derived-vs-stored-state/":"quizzes/kinney-react-performance--derived-vs-stored-state.json","/book/kinney/react-performance/flushsync-in-react-dom/":"quizzes/kinney-react-performance--flushsync-in-react-dom.json","/book/kinney/react-performance/gpu-acceleration-patterns/":"quizzes/kinney-react-performance--gpu-acceleration-patterns.json","/book/kinney/react-performance/graphql-react-performance/":"quizzes/kinney-react-performance--graphql-react-performance.json","/book/kinney/react-performance/identity-stability-props/":"quizzes/kinney-react-performance--identity-stability-props.json","/book/kinney/react-performance/image-and-asset-optimization/":"quizzes/kinney-react-performance--image-and-asset-optimization.json","/book/kinney/react-performance/image-optimization-advanced/":"quizzes/kinney-react-performance--image-optimization-advanced.json","/book/kinney/react-performance/index/":"quizzes/kinney-react-performance--index.json","/book/kinney/react-performance/inp-optimization-long-tasks/":"quizzes/kinney-react-performance--inp-optimization-long-tasks.json","/book/kinney/react-performance/inp-production-monitoring/":"quizzes/kinney-react-performance--inp-production-monitoring.json","/book/kinney/react-performance/key-stability-in-lists/":"quizzes/kinney-react-performance--key-stability-in-lists.json","/book/kinney/react-performance/lifting-state-intelligently/":"quizzes/kinney-react-performance--lifting-state-intelligently.json","/book/kinney/react-performance/measuring-performance-with-real-tools/":"quizzes/kinney-react-performance--measuring-performance-with-real-tools.json","/book/kinney/react-performance/memory-leak-detection/":"quizzes/kinney-react-performance--memory-leak-detection.json","/book/kinney/react-performance/memory-management-deep-dive/":"quizzes/kinney-react-performance--memory-management-deep-dive.json","/book/kinney/react-performance/micro-frontend-performance/":"quizzes/kinney-react-performance--micro-frontend-performance.json","/book/kinney/react-performance/offscreen-canvas-webgl/":"quizzes/kinney-react-performance--offscreen-canvas-webgl.json","/book/kinney/react-performance/optimizing-server-side-rendering/":"quizzes/kinney-react-performance--optimizing-server-side-rendering.json","/book/kinney/react-performance/performance-budgets-and-automation/":"quizzes/kinney-react-performance--performance-budgets-and-automation.json","/book/kinney/react-performance/performance-budgets-and-monitoring/":"quizzes/kinney-react-performance--performance-budgets-and-monitoring.json","/book/kinney/react-performance/performance-testing-implementation/":"quizzes/kinney-react-performance--performance-testing-implementation.json","/book/kinney/react-performance/performance-testing-strategy/":"quizzes/kinney-react-performance--performance-testing-strategy.json","/book/kinney/react-performance/priority-hints-resource-loading/":"quizzes/kinney-react-performance--priority-hints-resource-loading.json","/book/kinney/react-performance/production-performance-monitoring/":"quizzes/kinney-react-performance--production-performance-monitoring.json","/book/kinney/react-performance/react-19-compiler-guide/":"quizzes/kinney-react-performance--react-19-compiler-guide.json","/book/kinney/react-performance/react-cache-api/":"quizzes/kinney-react-performance--react-cache-api.json","/book/kinney/react-performance/react-compiler-migration-guide/":"quizzes/kinney-react-performance--react-compiler-migration-guide.json","/book/kinney/react-performance/react-memo-react-19-and-compiler-era/":"quizzes/kinney-react-performance--react-memo-react-19-and-compiler-era.json","/book/kinney/react-performance/react-server-components-rsc/":"quizzes/kinney-react-performance--react-server-components-rsc.json","/book/kinney/react-performance/real-time-data-performance/":"quizzes/kinney-react-performance--real-time-data-performance.json","/book/kinney/react-performance/real-time-scale-strategies/":"quizzes/kinney-react-performance--real-time-scale-strategies.json","/book/kinney/react-performance/resource-preloading-apis/":"quizzes/kinney-react-performance--resource-preloading-apis.json","/book/kinney/react-performance/selective-hydration-react-19/":"quizzes/kinney-react-performance--selective-hydration-react-19.json","/book/kinney/react-performance/separating-actions-from-state-two-contexts/":"quizzes/kinney-react-performance--separating-actions-from-state-two-contexts.json","/book/kinney/react-performance/service-worker-strategies/":"quizzes/kinney-react-performance--service-worker-strategies.json","/book/kinney/react-performance/speculation-rules-bfcache/":"quizzes/kinney-react-performance--speculation-rules-bfcache.json","/book/kinney/react-performance/streaming-ssr-optimization/":"quizzes/kinney-react-performance--streaming-ssr-optimization.json","/book/kinney/react-performance/suspense-for-data-fetching/":"quizzes/kinney-react-performance--suspense-for-data-fetching.json","/book/kinney/react-performance/swc-speedy-web-compiler/":"quizzes/kinney-react-performance--swc-speedy-web-compiler.json","/book/kinney/react-performance/the-use-hook/":"quizzes/kinney-react-performance--the-use-hook.json","/book/kinney/react-performance/tree-shaking-optimization/":"quizzes/kinney-react-performance--tree-shaking-optimization.json","/book/kinney/react-performance/understanding-reconciliation-react-19/":"quizzes/kinney-react-performance--understanding-reconciliation-react-19.json","/book/kinney/react-performance/useactionstate-performance/":"quizzes/kinney-react-performance--useactionstate-performance.json","/book/kinney/react-performance/usedeferredvalue-patterns/":"quizzes/kinney-react-performance--usedeferredvalue-patterns.json","/book/kinney/react-performance/uselayouteffect-performance/":"quizzes/kinney-react-performance--uselayouteffect-performance.json","/book/kinney/react-performance/usememo-usecallback-in-react-19/":"quizzes/kinney-react-performance--usememo-usecallback-in-react-19.json","/book/kinney/react-performance/usetransition-and-starttransition/":"quizzes/kinney-react-performance--usetransition-and-starttransition.json","/book/kinney/react-performance/view-transitions-api/":"quizzes/kinney-react-performance--view-transitions-api.json","/book/kinney/react-performance/virtual-dom-fiber-architecture/":"quizzes/kinney-react-performance--virtual-dom-fiber-architecture.json","/book/kinney/react-performance/web-workers-with-react/":"quizzes/kinney-react-performance--web-workers-with-react.json","/book/kinney/react-performance/webassembly-integration/":"quizzes/kinney-react-performance--webassembly-integration.json","/book/kinney/react-performance/windowing-and-virtualization/":"quizzes/kinney-react-performance--windowing-and-virtualization.json","/book/kinney/react-typescript/accessibility-and-aria-typing/":"quizzes/kinney-react-typescript--accessibility-and-aria-typing.json","/book/kinney/react-typescript/advanced-error-handling-patterns/":"quizzes/kinney-react-typescript--advanced-error-handling-patterns.json","/book/kinney/react-typescript/advanced-type-tricks-for-react/":"quizzes/kinney-react-typescript--advanced-type-tricks-for-react.json","/book/kinney/react-typescript/assets-and-module-declarations/":"quizzes/kinney-react-typescript--assets-and-module-declarations.json","/book/kinney/react-typescript/build-pipeline-tsc-swc/":"quizzes/kinney-react-typescript--build-pipeline-tsc-swc.json","/book/kinney/react-typescript/building-development-scripts/":"quizzes/kinney-react-typescript--building-development-scripts.json","/book/kinney/react-typescript/code-splitting-lazy-types/":"quizzes/kinney-react-typescript--code-splitting-lazy-types.json","/book/kinney/react-typescript/component-props-complete-guide/":"quizzes/kinney-react-typescript--component-props-complete-guide.json","/book/kinney/react-typescript/componenttype-hocs-render-props/":"quizzes/kinney-react-typescript--componenttype-hocs-render-props.json","/book/kinney/react-typescript/compound-components-and-slots-typing/":"quizzes/kinney-react-typescript--compound-components-and-slots-typing.json","/book/kinney/react-typescript/concurrent-features-typing-patterns/":"quizzes/kinney-react-typescript--concurrent-features-typing-patterns.json","/book/kinney/react-typescript/context-and-selectors-typing/":"quizzes/kinney-react-typescript--context-and-selectors-typing.json","/book/kinney/react-typescript/creating-todos-post-typescript/":"quizzes/kinney-react-typescript--creating-todos-post-typescript.json","/book/kinney/react-typescript/data-fetching-and-runtime-validation/":"quizzes/kinney-react-typescript--data-fetching-and-runtime-validation.json","/book/kinney/react-typescript/debugging-typescript-errors-guide/":"quizzes/kinney-react-typescript--debugging-typescript-errors-guide.json","/book/kinney/react-typescript/deleting-todos-state-cleanup/":"quizzes/kinney-react-typescript--deleting-todos-state-cleanup.json","/book/kinney/react-typescript/dev-tools-and-type-driven-dx/":"quizzes/kinney-react-typescript--dev-tools-and-type-driven-dx.json","/book/kinney/react-typescript/edge-ssr-and-runtime-types/":"quizzes/kinney-react-typescript--edge-ssr-and-runtime-types.json","/book/kinney/react-typescript/edge-ssr-hydration/":"quizzes/kinney-react-typescript--edge-ssr-hydration.json","/book/kinney/react-typescript/error-boundaries-and-suspense-boundaries/":"quizzes/kinney-react-typescript--error-boundaries-and-suspense-boundaries.json","/book/kinney/react-typescript/fetching-data-usestate/":"quizzes/kinney-react-typescript--fetching-data-usestate.json","/book/kinney/react-typescript/flushsync-and-imperative-dom/":"quizzes/kinney-react-typescript--flushsync-and-imperative-dom.json","/book/kinney/react-typescript/forms-actions-and-useactionstate/":"quizzes/kinney-react-typescript--forms-actions-and-useactionstate.json","/book/kinney/react-typescript/forms-events-and-number-inputs/":"quizzes/kinney-react-typescript--forms-events-and-number-inputs.json","/book/kinney/react-typescript/forwardref-memo-and-displayname/":"quizzes/kinney-react-typescript--forwardref-memo-and-displayname.json","/book/kinney/react-typescript/full-crud-todo-app/":"quizzes/kinney-react-typescript--full-crud-todo-app.json","/book/kinney/react-typescript/function-overloads-in-react/":"quizzes/kinney-react-typescript--function-overloads-in-react.json","/book/kinney/react-typescript/higher-order-components-typing/":"quizzes/kinney-react-typescript--higher-order-components-typing.json","/book/kinney/react-typescript/index/":"quizzes/kinney-react-typescript--index.json","/book/kinney/react-typescript/jsx-types-reactnode-reactelement/":"quizzes/kinney-react-typescript--jsx-types-reactnode-reactelement.json","/book/kinney/react-typescript/loading-states-error-handling/":"quizzes/kinney-react-typescript--loading-states-error-handling.json","/book/kinney/react-typescript/migrating-from-proptypes/":"quizzes/kinney-react-typescript--migrating-from-proptypes.json","/book/kinney/react-typescript/migrating-javascript-to-typescript/":"quizzes/kinney-react-typescript--migrating-javascript-to-typescript.json","/book/kinney/react-typescript/mirror-dom-props/":"quizzes/kinney-react-typescript--mirror-dom-props.json","/book/kinney/react-typescript/module-federation-typescript/":"quizzes/kinney-react-typescript--module-federation-typescript.json","/book/kinney/react-typescript/module-resolution-and-paths/":"quizzes/kinney-react-typescript--module-resolution-and-paths.json","/book/kinney/react-typescript/monorepos-and-shared-ui-types/":"quizzes/kinney-react-typescript--monorepos-and-shared-ui-types.json","/book/kinney/react-typescript/passing-dispatch-and-context/":"quizzes/kinney-react-typescript--passing-dispatch-and-context.json","/book/kinney/react-typescript/polymorphic-components-and-as-prop/":"quizzes/kinney-react-typescript--polymorphic-components-and-as-prop.json","/book/kinney/react-typescript/prop-combinations-and-unions/":"quizzes/kinney-react-typescript--prop-combinations-and-unions.json","/book/kinney/react-typescript/react-performance-with-typescript/":"quizzes/kinney-react-typescript--react-performance-with-typescript.json","/book/kinney/react-typescript/react-query-trpc/":"quizzes/kinney-react-typescript--react-query-trpc.json","/book/kinney/react-typescript/react-server-components-types/":"quizzes/kinney-react-typescript--react-server-components-types.json","/book/kinney/react-typescript/react-state-management-with-typescript/":"quizzes/kinney-react-typescript--react-state-management-with-typescript.json","/book/kinney/react-typescript/react-typescript-mental-models/":"quizzes/kinney-react-typescript--react-typescript-mental-models.json","/book/kinney/react-typescript/reading-todos-get-typescript/":"quizzes/kinney-react-typescript--reading-todos-get-typescript.json","/book/kinney/react-typescript/realtime-typing-websockets-and-sse/":"quizzes/kinney-react-typescript--realtime-typing-websockets-and-sse.json","/book/kinney/react-typescript/render-props-and-hoc-alternatives/":"quizzes/kinney-react-typescript--render-props-and-hoc-alternatives.json","/book/kinney/react-typescript/resource-preloading-apis-types/":"quizzes/kinney-react-typescript--resource-preloading-apis-types.json","/book/kinney/react-typescript/result-types-and-error-handling/":"quizzes/kinney-react-typescript--result-types-and-error-handling.json","/book/kinney/react-typescript/routing-and-parameters-typing/":"quizzes/kinney-react-typescript--routing-and-parameters-typing.json","/book/kinney/react-typescript/rsc-server-actions/":"quizzes/kinney-react-typescript--rsc-server-actions.json","/book/kinney/react-typescript/safer-createcontext-helpers/":"quizzes/kinney-react-typescript--safer-createcontext-helpers.json","/book/kinney/react-typescript/security-and-escaping-types/":"quizzes/kinney-react-typescript--security-and-escaping-types.json","/book/kinney/react-typescript/setting-up-linting-and-formatting/":"quizzes/kinney-react-typescript--setting-up-linting-and-formatting.json","/book/kinney/react-typescript/setting-up-react-and-typescript/":"quizzes/kinney-react-typescript--setting-up-react-and-typescript.json","/book/kinney/react-typescript/streaming-ssr-typescript/":"quizzes/kinney-react-typescript--streaming-ssr-typescript.json","/book/kinney/react-typescript/strictness-options-for-react/":"quizzes/kinney-react-typescript--strictness-options-for-react.json","/book/kinney/react-typescript/styling-csstype-and-css-modules/":"quizzes/kinney-react-typescript--styling-csstype-and-css-modules.json","/book/kinney/react-typescript/tailwind-cva-typed-variants/":"quizzes/kinney-react-typescript--tailwind-cva-typed-variants.json","/book/kinney/react-typescript/testing-react-typescript/":"quizzes/kinney-react-typescript--testing-react-typescript.json","/book/kinney/react-typescript/the-use-hook-and-suspense-typing/":"quizzes/kinney-react-typescript--the-use-hook-and-suspense-typing.json","/book/kinney/react-typescript/tsconfig-deep-dive-react/":"quizzes/kinney-react-typescript--tsconfig-deep-dive-react.json","/book/kinney/react-typescript/type-level-testing-in-practice/":"quizzes/kinney-react-typescript--type-level-testing-in-practice.json","/book/kinney/react-typescript/typesafe-environment-variables/":"quizzes/kinney-react-typescript--typesafe-environment-variables.json","/book/kinney/react-typescript/typescript-conditional-mapped-types/":"quizzes/kinney-react-typescript--typescript-conditional-mapped-types.json","/book/kinney/react-typescript/typescript-discriminated-unions/":"quizzes/kinney-react-typescript--typescript-discriminated-unions.json","/book/kinney/react-typescript/typescript-generics-deep-dive/":"quizzes/kinney-react-typescript--typescript-generics-deep-dive.json","/book/kinney/react-typescript/typescript-modules-declarations/":"quizzes/kinney-react-typescript--typescript-modules-declarations.json","/book/kinney/react-typescript/typescript-react-eslint-rules/":"quizzes/kinney-react-typescript--typescript-react-eslint-rules.json","/book/kinney/react-typescript/typescript-react-hooks/":"quizzes/kinney-react-typescript--typescript-react-hooks.json","/book/kinney/react-typescript/typescript-react-patterns/":"quizzes/kinney-react-typescript--typescript-react-patterns.json","/book/kinney/react-typescript/typescript-react-testing/":"quizzes/kinney-react-typescript--typescript-react-testing.json","/book/kinney/react-typescript/typescript-structural-typing/":"quizzes/kinney-react-typescript--typescript-structural-typing.json","/book/kinney/react-typescript/typescript-template-literal-types/":"quizzes/kinney-react-typescript--typescript-template-literal-types.json","/book/kinney/react-typescript/typescript-type-inference-mastery/":"quizzes/kinney-react-typescript--typescript-type-inference-mastery.json","/book/kinney/react-typescript/typescript-type-level-programming/":"quizzes/kinney-react-typescript--typescript-type-level-programming.json","/book/kinney/react-typescript/typescript-type-narrowing-control-flow/":"quizzes/kinney-react-typescript--typescript-type-narrowing-control-flow.json","/book/kinney/react-typescript/typescript-type-system-fundamentals/":"quizzes/kinney-react-typescript--typescript-type-system-fundamentals.json","/book/kinney/react-typescript/typescript-unknown-vs-any/":"quizzes/kinney-react-typescript--typescript-unknown-vs-any.json","/book/kinney/react-typescript/typescript-utility-types-complete/":"quizzes/kinney-react-typescript--typescript-utility-types-complete.json","/book/kinney/react-typescript/typescript-without-trying/":"quizzes/kinney-react-typescript--typescript-without-trying.json","/book/kinney/react-typescript/typing-dom-and-react-events/":"quizzes/kinney-react-typescript--typing-dom-and-react-events.json","/book/kinney/react-typescript/updating-todos-optimistic/":"quizzes/kinney-react-typescript--updating-todos-optimistic.json","/book/kinney/react-typescript/use-layout-effect-and-effect-typing/":"quizzes/kinney-react-typescript--use-layout-effect-and-effect-typing.json","/book/kinney/react-typescript/useoptimistic-typed-optimism/":"quizzes/kinney-react-typescript--useoptimistic-typed-optimism.json","/book/kinney/react-typescript/useref-and-imperative-handles/":"quizzes/kinney-react-typescript--useref-and-imperative-handles.json","/book/kinney/react-typescript/usestate-typescript-basics/":"quizzes/kinney-react-typescript--usestate-typescript-basics.json","/book/kinney/react-typescript/utility-types-in-practice/":"quizzes/kinney-react-typescript--utility-types-in-practice.json","/book/kinney/react-typescript/vite-react-typescript-optimization/":"quizzes/kinney-react-typescript--vite-react-typescript-optimization.json","/book/kinney/self-testing-ai-agents/accessibility-as-a-quality-gate/":"quizzes/kinney-self-testing-ai-agents--accessibility-as-a-quality-gate.json","/book/kinney/self-testing-ai-agents/add-a-nightly-verification-workflow-solution/":"quizzes/kinney-self-testing-ai-agents--add-a-nightly-verification-workflow-solution.json","/book/kinney/self-testing-ai-agents/add-cross-browser-coverage-solution/":"quizzes/kinney-self-testing-ai-agents--add-cross-browser-coverage-solution.json","/book/kinney/self-testing-ai-agents/add-performance-budgets-to-shelf-solution/":"quizzes/kinney-self-testing-ai-agents--add-performance-budgets-to-shelf-solution.json","/book/kinney/self-testing-ai-agents/add-post-deploy-smoke-checks-to-shelf-solution/":"quizzes/kinney-self-testing-ai-agents--add-post-deploy-smoke-checks-to-shelf-solution.json","/book/kinney/self-testing-ai-agents/advanced-playwright-apis/":"quizzes/kinney-self-testing-ai-agents--advanced-playwright-apis.json","/book/kinney/self-testing-ai-agents/api-and-ui-hybrid-tests/":"quizzes/kinney-self-testing-ai-agents--api-and-ui-hybrid-tests.json","/book/kinney/self-testing-ai-agents/api-request-context-beyond-storage-state/":"quizzes/kinney-self-testing-ai-agents--api-request-context-beyond-storage-state.json","/book/kinney/self-testing-ai-agents/approaches-to-har-recording/":"quizzes/kinney-self-testing-ai-agents--approaches-to-har-recording.json","/book/kinney/self-testing-ai-agents/bugbot-on-a-planted-bug-solution/":"quizzes/kinney-self-testing-ai-agents--bugbot-on-a-planted-bug-solution.json","/book/kinney/self-testing-ai-agents/build-a-failure-dossier-for-shelf-solution/":"quizzes/kinney-self-testing-ai-agents--build-a-failure-dossier-for-shelf-solution.json","/book/kinney/self-testing-ai-agents/capstone-the-whole-loop-end-to-end/":"quizzes/kinney-self-testing-ai-agents--capstone-the-whole-loop-end-to-end.json","/book/kinney/self-testing-ai-agents/ci-as-the-loop-of-last-resort/":"quizzes/kinney-self-testing-ai-agents--ci-as-the-loop-of-last-resort.json","/book/kinney/self-testing-ai-agents/configuring-playwright/":"quizzes/kinney-self-testing-ai-agents--configuring-playwright.json","/book/kinney/self-testing-ai-agents/cross-browser-validation-without-burning-the-dev-loop/":"quizzes/kinney-self-testing-ai-agents--cross-browser-validation-without-burning-the-dev-loop.json","/book/kinney/self-testing-ai-agents/dead-code-detection/":"quizzes/kinney-self-testing-ai-agents--dead-code-detection.json","/book/kinney/self-testing-ai-agents/deterministic-state-and-test-isolation/":"quizzes/kinney-self-testing-ai-agents--deterministic-state-and-test-isolation.json","/book/kinney/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build/":"quizzes/kinney-self-testing-ai-agents--failure-dossiers-what-agents-actually-need-from-a-red-build.json","/book/kinney/self-testing-ai-agents/fixtures-worker-scoped-test-scoped/":"quizzes/kinney-self-testing-ai-agents--fixtures-worker-scoped-test-scoped.json","/book/kinney/self-testing-ai-agents/flaky-test-triage/":"quizzes/kinney-self-testing-ai-agents--flaky-test-triage.json","/book/kinney/self-testing-ai-agents/generate-and-heal-with-playwright-agents-solution/":"quizzes/kinney-self-testing-ai-agents--generate-and-heal-with-playwright-agents-solution.json","/book/kinney/self-testing-ai-agents/git-hooks-with-lefthook/":"quizzes/kinney-self-testing-ai-agents--git-hooks-with-lefthook.json","/book/kinney/self-testing-ai-agents/harden-the-flaky-rate-book-test-solution/":"quizzes/kinney-self-testing-ai-agents--harden-the-flaky-rate-book-test-solution.json","/book/kinney/self-testing-ai-agents/index/":"quizzes/kinney-self-testing-ai-agents--index.json","/book/kinney/self-testing-ai-agents/instructions-that-wire-the-agent-in/":"quizzes/kinney-self-testing-ai-agents--instructions-that-wire-the-agent-in.json","/book/kinney/self-testing-ai-agents/lab-add-a-nightly-verification-workflow/":"quizzes/kinney-self-testing-ai-agents--lab-add-a-nightly-verification-workflow.json","/book/kinney/self-testing-ai-agents/lab-add-cross-browser-coverage/":"quizzes/kinney-self-testing-ai-agents--lab-add-cross-browser-coverage.json","/book/kinney/self-testing-ai-agents/lab-add-performance-budgets-to-shelf/":"quizzes/kinney-self-testing-ai-agents--lab-add-performance-budgets-to-shelf.json","/book/kinney/self-testing-ai-agents/lab-add-post-deploy-smoke-checks-to-shelf/":"quizzes/kinney-self-testing-ai-agents--lab-add-post-deploy-smoke-checks-to-shelf.json","/book/kinney/self-testing-ai-agents/lab-bugbot-on-a-planted-bug/":"quizzes/kinney-self-testing-ai-agents--lab-bugbot-on-a-planted-bug.json","/book/kinney/self-testing-ai-agents/lab-build-a-failure-dossier-for-shelf/":"quizzes/kinney-self-testing-ai-agents--lab-build-a-failure-dossier-for-shelf.json","/book/kinney/self-testing-ai-agents/lab-generate-and-heal-with-playwright-agents/":"quizzes/kinney-self-testing-ai-agents--lab-generate-and-heal-with-playwright-agents.json","/book/kinney/self-testing-ai-agents/lab-harden-the-flaky-rate-book-test/":"quizzes/kinney-self-testing-ai-agents--lab-harden-the-flaky-rate-book-test.json","/book/kinney/self-testing-ai-agents/lab-locator-challenges/":"quizzes/kinney-self-testing-ai-agents--lab-locator-challenges.json","/book/kinney/self-testing-ai-agents/lab-port-the-review-loop-beyond-bugbot/":"quizzes/kinney-self-testing-ai-agents--lab-port-the-review-loop-beyond-bugbot.json","/book/kinney/self-testing-ai-agents/lab-refactor-shelf-fixtures/":"quizzes/kinney-self-testing-ai-agents--lab-refactor-shelf-fixtures.json","/book/kinney/self-testing-ai-agents/lab-rewrite-the-bad-claude-md/":"quizzes/kinney-self-testing-ai-agents--lab-rewrite-the-bad-claude-md.json","/book/kinney/self-testing-ai-agents/lab-tag-and-step-annotate-the-shelf-suite/":"quizzes/kinney-self-testing-ai-agents--lab-tag-and-step-annotate-the-shelf-suite.json","/book/kinney/self-testing-ai-agents/lab-translate-the-shelf-loop-to-your-stack/":"quizzes/kinney-self-testing-ai-agents--lab-translate-the-shelf-loop-to-your-stack.json","/book/kinney/self-testing-ai-agents/lab-triage-three-traces/":"quizzes/kinney-self-testing-ai-agents--lab-triage-three-traces.json","/book/kinney/self-testing-ai-agents/lab-wire-accessibility-checks-into-shelf/":"quizzes/kinney-self-testing-ai-agents--lab-wire-accessibility-checks-into-shelf.json","/book/kinney/self-testing-ai-agents/lab-wire-the-static-layer-into-shelf/":"quizzes/kinney-self-testing-ai-agents--lab-wire-the-static-layer-into-shelf.json","/book/kinney/self-testing-ai-agents/lab-wire-visual-regression-into-the-dev-loop/":"quizzes/kinney-self-testing-ai-agents--lab-wire-visual-regression-into-the-dev-loop.json","/book/kinney/self-testing-ai-agents/lab-wrap-a-custom-verification-mcp/":"quizzes/kinney-self-testing-ai-agents--lab-wrap-a-custom-verification-mcp.json","/book/kinney/self-testing-ai-agents/lab-write-the-ci-workflow-from-scratch/":"quizzes/kinney-self-testing-ai-agents--lab-write-the-ci-workflow-from-scratch.json","/book/kinney/self-testing-ai-agents/lint-and-types-as-guardrails/":"quizzes/kinney-self-testing-ai-agents--lint-and-types-as-guardrails.json","/book/kinney/self-testing-ai-agents/locator-challenges-solution/":"quizzes/kinney-self-testing-ai-agents--locator-challenges-solution.json","/book/kinney/self-testing-ai-agents/locators-and-the-accessibility-hierarchy/":"quizzes/kinney-self-testing-ai-agents--locators-and-the-accessibility-hierarchy.json","/book/kinney/self-testing-ai-agents/making-it-hard-to-cheat-the-guardrails/":"quizzes/kinney-self-testing-ai-agents--making-it-hard-to-cheat-the-guardrails.json","/book/kinney/self-testing-ai-agents/mocking-browser-apis/":"quizzes/kinney-self-testing-ai-agents--mocking-browser-apis.json","/book/kinney/self-testing-ai-agents/nightly-verification-loops/":"quizzes/kinney-self-testing-ai-agents--nightly-verification-loops.json","/book/kinney/self-testing-ai-agents/performance-budgets-as-a-feedback-loop/":"quizzes/kinney-self-testing-ai-agents--performance-budgets-as-a-feedback-loop.json","/book/kinney/self-testing-ai-agents/playwright-codegen/":"quizzes/kinney-self-testing-ai-agents--playwright-codegen.json","/book/kinney/self-testing-ai-agents/playwright-projects/":"quizzes/kinney-self-testing-ai-agents--playwright-projects.json","/book/kinney/self-testing-ai-agents/playwright-test-agents/":"quizzes/kinney-self-testing-ai-agents--playwright-test-agents.json","/book/kinney/self-testing-ai-agents/playwright-trace-viewer/":"quizzes/kinney-self-testing-ai-agents--playwright-trace-viewer.json","/book/kinney/self-testing-ai-agents/playwright-ui-mode/":"quizzes/kinney-self-testing-ai-agents--playwright-ui-mode.json","/book/kinney/self-testing-ai-agents/playwright-web-server-without-surprises/":"quizzes/kinney-self-testing-ai-agents--playwright-web-server-without-surprises.json","/book/kinney/self-testing-ai-agents/port-the-review-loop-beyond-bugbot-solution/":"quizzes/kinney-self-testing-ai-agents--port-the-review-loop-beyond-bugbot-solution.json","/book/kinney/self-testing-ai-agents/porting-the-shelf-loop-to-another-stack/":"quizzes/kinney-self-testing-ai-agents--porting-the-shelf-loop-to-another-stack.json","/book/kinney/self-testing-ai-agents/post-merge-and-post-deploy-validation/":"quizzes/kinney-self-testing-ai-agents--post-merge-and-post-deploy-validation.json","/book/kinney/self-testing-ai-agents/reading-a-trace/":"quizzes/kinney-self-testing-ai-agents--reading-a-trace.json","/book/kinney/self-testing-ai-agents/recording-hars-for-network-isolation/":"quizzes/kinney-self-testing-ai-agents--recording-hars-for-network-isolation.json","/book/kinney/self-testing-ai-agents/refactor-shelf-fixtures-solution/":"quizzes/kinney-self-testing-ai-agents--refactor-shelf-fixtures-solution.json","/book/kinney/self-testing-ai-agents/review-portability-beyond-bugbot/":"quizzes/kinney-self-testing-ai-agents--review-portability-beyond-bugbot.json","/book/kinney/self-testing-ai-agents/rewrite-the-bad-claude-md-solution/":"quizzes/kinney-self-testing-ai-agents--rewrite-the-bad-claude-md-solution.json","/book/kinney/self-testing-ai-agents/route-based-network-interception/":"quizzes/kinney-self-testing-ai-agents--route-based-network-interception.json","/book/kinney/self-testing-ai-agents/runtime-probes-in-the-development-loop/":"quizzes/kinney-self-testing-ai-agents--runtime-probes-in-the-development-loop.json","/book/kinney/self-testing-ai-agents/runtime-tools-compared/":"quizzes/kinney-self-testing-ai-agents--runtime-tools-compared.json","/book/kinney/self-testing-ai-agents/secret-scanning-with-gitleaks/":"quizzes/kinney-self-testing-ai-agents--secret-scanning-with-gitleaks.json","/book/kinney/self-testing-ai-agents/skills-rules-and-hooks/":"quizzes/kinney-self-testing-ai-agents--skills-rules-and-hooks.json","/book/kinney/self-testing-ai-agents/storage-state-authentication/":"quizzes/kinney-self-testing-ai-agents--storage-state-authentication.json","/book/kinney/self-testing-ai-agents/structured-cli-output-as-pipeline-glue/":"quizzes/kinney-self-testing-ai-agents--structured-cli-output-as-pipeline-glue.json","/book/kinney/self-testing-ai-agents/tag-and-step-annotate-the-shelf-suite-solution/":"quizzes/kinney-self-testing-ai-agents--tag-and-step-annotate-the-shelf-suite-solution.json","/book/kinney/self-testing-ai-agents/test-step-tags-annotations/":"quizzes/kinney-self-testing-ai-agents--test-step-tags-annotations.json","/book/kinney/self-testing-ai-agents/testing-third-party-authentication/":"quizzes/kinney-self-testing-ai-agents--testing-third-party-authentication.json","/book/kinney/self-testing-ai-agents/the-hypothesis/":"quizzes/kinney-self-testing-ai-agents--the-hypothesis.json","/book/kinney/self-testing-ai-agents/the-second-opinion/":"quizzes/kinney-self-testing-ai-agents--the-second-opinion.json","/book/kinney/self-testing-ai-agents/the-static-layer-as-underlayment/":"quizzes/kinney-self-testing-ai-agents--the-static-layer-as-underlayment.json","/book/kinney/self-testing-ai-agents/the-testing-pyramid-as-a-feedback-hierarchy/":"quizzes/kinney-self-testing-ai-agents--the-testing-pyramid-as-a-feedback-hierarchy.json","/book/kinney/self-testing-ai-agents/the-waiting-story/":"quizzes/kinney-self-testing-ai-agents--the-waiting-story.json","/book/kinney/self-testing-ai-agents/translate-the-shelf-loop-to-your-stack-solution/":"quizzes/kinney-self-testing-ai-agents--translate-the-shelf-loop-to-your-stack-solution.json","/book/kinney/self-testing-ai-agents/triage-three-traces-solution/":"quizzes/kinney-self-testing-ai-agents--triage-three-traces-solution.json","/book/kinney/self-testing-ai-agents/tuning-bugbot-for-your-codebase/":"quizzes/kinney-self-testing-ai-agents--tuning-bugbot-for-your-codebase.json","/book/kinney/self-testing-ai-agents/visual-regression-as-a-feedback-loop/":"quizzes/kinney-self-testing-ai-agents--visual-regression-as-a-feedback-loop.json","/book/kinney/self-testing-ai-agents/where-fixtures-actually-help/":"quizzes/kinney-self-testing-ai-agents--where-fixtures-actually-help.json","/book/kinney/self-testing-ai-agents/wire-accessibility-checks-into-shelf-solution/":"quizzes/kinney-self-testing-ai-agents--wire-accessibility-checks-into-shelf-solution.json","/book/kinney/self-testing-ai-agents/wire-the-static-layer-into-shelf-solution/":"quizzes/kinney-self-testing-ai-agents--wire-the-static-layer-into-shelf-solution.json","/book/kinney/self-testing-ai-agents/wire-visual-regression-into-the-dev-loop-solution/":"quizzes/kinney-self-testing-ai-agents--wire-visual-regression-into-the-dev-loop-solution.json","/book/kinney/self-testing-ai-agents/wrap-a-custom-verification-mcp-solution/":"quizzes/kinney-self-testing-ai-agents--wrap-a-custom-verification-mcp-solution.json","/book/kinney/self-testing-ai-agents/write-the-ci-workflow-from-scratch-solution/":"quizzes/kinney-self-testing-ai-agents--write-the-ci-workflow-from-scratch-solution.json","/book/kinney/self-testing-ai-agents/writing-a-custom-mcp-wrapper/":"quizzes/kinney-self-testing-ai-agents--writing-a-custom-mcp-wrapper.json","/book/kinney/storybook/accessibility-testing/":"quizzes/kinney-storybook--accessibility-testing.json","/book/kinney/storybook/add-an-addon/":"quizzes/kinney-storybook--add-an-addon.json","/book/kinney/storybook/adding-a-size-variant/":"quizzes/kinney-storybook--adding-a-size-variant.json","/book/kinney/storybook/adding-button-sizes-exercise/":"quizzes/kinney-storybook--adding-button-sizes-exercise.json","/book/kinney/storybook/adding-button-sizes-solution/":"quizzes/kinney-storybook--adding-button-sizes-solution.json","/book/kinney/storybook/adding-dark-mode-to-our-components/":"quizzes/kinney-storybook--adding-dark-mode-to-our-components.json","/book/kinney/storybook/adding-variants/":"quizzes/kinney-storybook--adding-variants.json","/book/kinney/storybook/arg-types/":"quizzes/kinney-storybook--arg-types.json","/book/kinney/storybook/callout-component-exercise/":"quizzes/kinney-storybook--callout-component-exercise.json","/book/kinney/storybook/callout-component-solution/":"quizzes/kinney-storybook--callout-component-solution.json","/book/kinney/storybook/class-variance-authority/":"quizzes/kinney-storybook--class-variance-authority.json","/book/kinney/storybook/color-palette-solution/":"quizzes/kinney-storybook--color-palette-solution.json","/book/kinney/storybook/color-palette/":"quizzes/kinney-storybook--color-palette.json","/book/kinney/storybook/controls/":"quizzes/kinney-storybook--controls.json","/book/kinney/storybook/creating-an-icon-component/":"quizzes/kinney-storybook--creating-an-icon-component.json","/book/kinney/storybook/customizing-tailwind-colors/":"quizzes/kinney-storybook--customizing-tailwind-colors.json","/book/kinney/storybook/dark-mode-alternative/":"quizzes/kinney-storybook--dark-mode-alternative.json","/book/kinney/storybook/decorators/":"quizzes/kinney-storybook--decorators.json","/book/kinney/storybook/default-args/":"quizzes/kinney-storybook--default-args.json","/book/kinney/storybook/figma-in-storybook/":"quizzes/kinney-storybook--figma-in-storybook.json","/book/kinney/storybook/forcing-dark-mode/":"quizzes/kinney-storybook--forcing-dark-mode.json","/book/kinney/storybook/icon-gallery/":"quizzes/kinney-storybook--icon-gallery.json","/book/kinney/storybook/importing-fontsource-fonts/":"quizzes/kinney-storybook--importing-fontsource-fonts.json","/book/kinney/storybook/index/":"quizzes/kinney-storybook--index.json","/book/kinney/storybook/loaders/":"quizzes/kinney-storybook--loaders.json","/book/kinney/storybook/mdx/":"quizzes/kinney-storybook--mdx.json","/book/kinney/storybook/mock-service-worker/":"quizzes/kinney-storybook--mock-service-worker.json","/book/kinney/storybook/naming-and-hierarchy/":"quizzes/kinney-storybook--naming-and-hierarchy.json","/book/kinney/storybook/parameters/":"quizzes/kinney-storybook--parameters.json","/book/kinney/storybook/play-functions/":"quizzes/kinney-storybook--play-functions.json","/book/kinney/storybook/sandboxes/":"quizzes/kinney-storybook--sandboxes.json","/book/kinney/storybook/setting-up-tailwind/":"quizzes/kinney-storybook--setting-up-tailwind.json","/book/kinney/storybook/setting-up/":"quizzes/kinney-storybook--setting-up.json","/book/kinney/storybook/storybook-in-figma/":"quizzes/kinney-storybook--storybook-in-figma.json","/book/kinney/storybook/test-runner/":"quizzes/kinney-storybook--test-runner.json","/book/kinney/storybook/testing-components-with-storybook/":"quizzes/kinney-storybook--testing-components-with-storybook.json","/book/kinney/storybook/text-area-disabled-play-function-solution/":"quizzes/kinney-storybook--text-area-disabled-play-function-solution.json","/book/kinney/storybook/typeset/":"quizzes/kinney-storybook--typeset.json","/book/kinney/storybook/visual-tests/":"quizzes/kinney-storybook--visual-tests.json","/book/kinney/storybook/writing-stories/":"quizzes/kinney-storybook--writing-stories.json","/book/kinney/tailwind/aria-integration/":"quizzes/kinney-tailwind--aria-integration.json","/book/kinney/tailwind/at-property/":"quizzes/kinney-tailwind--at-property.json","/book/kinney/tailwind/before-and-after-pseudo-selectors/":"quizzes/kinney-tailwind--before-and-after-pseudo-selectors.json","/book/kinney/tailwind/border-outline-ring/":"quizzes/kinney-tailwind--border-outline-ring.json","/book/kinney/tailwind/breakpoint-utilities/":"quizzes/kinney-tailwind--breakpoint-utilities.json","/book/kinney/tailwind/build-process-and-tooling/":"quizzes/kinney-tailwind--build-process-and-tooling.json","/book/kinney/tailwind/building-a-blog-layout/":"quizzes/kinney-tailwind--building-a-blog-layout.json","/book/kinney/tailwind/building-a-button/":"quizzes/kinney-tailwind--building-a-button.json","/book/kinney/tailwind/building-a-card-list/":"quizzes/kinney-tailwind--building-a-card-list.json","/book/kinney/tailwind/building-a-card/":"quizzes/kinney-tailwind--building-a-card.json","/book/kinney/tailwind/building-a-compound-input/":"quizzes/kinney-tailwind--building-a-compound-input.json","/book/kinney/tailwind/building-a-dashboard/":"quizzes/kinney-tailwind--building-a-dashboard.json","/book/kinney/tailwind/building-a-form-input/":"quizzes/kinney-tailwind--building-a-form-input.json","/book/kinney/tailwind/building-a-modal/":"quizzes/kinney-tailwind--building-a-modal.json","/book/kinney/tailwind/building-a-popover/":"quizzes/kinney-tailwind--building-a-popover.json","/book/kinney/tailwind/building-a-statistics-card/":"quizzes/kinney-tailwind--building-a-statistics-card.json","/book/kinney/tailwind/building-an-image-card-hover-overlay/":"quizzes/kinney-tailwind--building-an-image-card-hover-overlay.json","/book/kinney/tailwind/building-an-interactive-checklist/":"quizzes/kinney-tailwind--building-an-interactive-checklist.json","/book/kinney/tailwind/building-an-invoice-table/":"quizzes/kinney-tailwind--building-an-invoice-table.json","/book/kinney/tailwind/building-details-disclosure/":"quizzes/kinney-tailwind--building-details-disclosure.json","/book/kinney/tailwind/built-in-animations/":"quizzes/kinney-tailwind--built-in-animations.json","/book/kinney/tailwind/button-exemplars/":"quizzes/kinney-tailwind--button-exemplars.json","/book/kinney/tailwind/button-solutions/":"quizzes/kinney-tailwind--button-solutions.json","/book/kinney/tailwind/caret-and-accent-color/":"quizzes/kinney-tailwind--caret-and-accent-color.json","/book/kinney/tailwind/clsx-and-tailwind-merge/":"quizzes/kinney-tailwind--clsx-and-tailwind-merge.json","/book/kinney/tailwind/color-mix/":"quizzes/kinney-tailwind--color-mix.json","/book/kinney/tailwind/colors-and-css-variables/":"quizzes/kinney-tailwind--colors-and-css-variables.json","/book/kinney/tailwind/complex-grid-templates/":"quizzes/kinney-tailwind--complex-grid-templates.json","/book/kinney/tailwind/container-queries/":"quizzes/kinney-tailwind--container-queries.json","/book/kinney/tailwind/css-grid-the-basics/":"quizzes/kinney-tailwind--css-grid-the-basics.json","/book/kinney/tailwind/current-color/":"quizzes/kinney-tailwind--current-color.json","/book/kinney/tailwind/cva-tailwind/":"quizzes/kinney-tailwind--cva-tailwind.json","/book/kinney/tailwind/dark-mode/":"quizzes/kinney-tailwind--dark-mode.json","/book/kinney/tailwind/data-attribute-variants/":"quizzes/kinney-tailwind--data-attribute-variants.json","/book/kinney/tailwind/defining-grid-columns-and-rows/":"quizzes/kinney-tailwind--defining-grid-columns-and-rows.json","/book/kinney/tailwind/flexbox-aligning-individual-items/":"quizzes/kinney-tailwind--flexbox-aligning-individual-items.json","/book/kinney/tailwind/flexbox-alignment/":"quizzes/kinney-tailwind--flexbox-alignment.json","/book/kinney/tailwind/flexbox-direction-and-wrapping/":"quizzes/kinney-tailwind--flexbox-direction-and-wrapping.json","/book/kinney/tailwind/flexbox-growing-and-shrinking/":"quizzes/kinney-tailwind--flexbox-growing-and-shrinking.json","/book/kinney/tailwind/flexbox-initial-size/":"quizzes/kinney-tailwind--flexbox-initial-size.json","/book/kinney/tailwind/flexbox-multi-directional-layouts/":"quizzes/kinney-tailwind--flexbox-multi-directional-layouts.json","/book/kinney/tailwind/flexbox-order-manipulation/":"quizzes/kinney-tailwind--flexbox-order-manipulation.json","/book/kinney/tailwind/focus-states/":"quizzes/kinney-tailwind--focus-states.json","/book/kinney/tailwind/form-improvements/":"quizzes/kinney-tailwind--form-improvements.json","/book/kinney/tailwind/gradients/":"quizzes/kinney-tailwind--gradients.json","/book/kinney/tailwind/grid-alignment-and-justification/":"quizzes/kinney-tailwind--grid-alignment-and-justification.json","/book/kinney/tailwind/grid-arbitrary-column-counts/":"quizzes/kinney-tailwind--grid-arbitrary-column-counts.json","/book/kinney/tailwind/grid-auto-fit-and-auto-fill-patterns/":"quizzes/kinney-tailwind--grid-auto-fit-and-auto-fill-patterns.json","/book/kinney/tailwind/grid-auto-placement-and-implicit-tracks/":"quizzes/kinney-tailwind--grid-auto-placement-and-implicit-tracks.json","/book/kinney/tailwind/grid-dynamic-columns/":"quizzes/kinney-tailwind--grid-dynamic-columns.json","/book/kinney/tailwind/grid-multi-column-layouts-columns-utility/":"quizzes/kinney-tailwind--grid-multi-column-layouts-columns-utility.json","/book/kinney/tailwind/grid-subgrids/":"quizzes/kinney-tailwind--grid-subgrids.json","/book/kinney/tailwind/group-and-peer-modifiers/":"quizzes/kinney-tailwind--group-and-peer-modifiers.json","/book/kinney/tailwind/has-challenges/":"quizzes/kinney-tailwind--has-challenges.json","/book/kinney/tailwind/has-solutions/":"quizzes/kinney-tailwind--has-solutions.json","/book/kinney/tailwind/has-utility/":"quizzes/kinney-tailwind--has-utility.json","/book/kinney/tailwind/how-tailwind-detects-classes/":"quizzes/kinney-tailwind--how-tailwind-detects-classes.json","/book/kinney/tailwind/in-utility/":"quizzes/kinney-tailwind--in-utility.json","/book/kinney/tailwind/index/":"quizzes/kinney-tailwind--index.json","/book/kinney/tailwind/inert-utility/":"quizzes/kinney-tailwind--inert-utility.json","/book/kinney/tailwind/line-spacing-and-letter-spacing/":"quizzes/kinney-tailwind--line-spacing-and-letter-spacing.json","/book/kinney/tailwind/navigation-menu-container-queries/":"quizzes/kinney-tailwind--navigation-menu-container-queries.json","/book/kinney/tailwind/not-utility/":"quizzes/kinney-tailwind--not-utility.json","/book/kinney/tailwind/oklch-colors/":"quizzes/kinney-tailwind--oklch-colors.json","/book/kinney/tailwind/placing-grid-items-spanning-and-positioning/":"quizzes/kinney-tailwind--placing-grid-items-spanning-and-positioning.json","/book/kinney/tailwind/pulse-and-loading-indicator-patterns/":"quizzes/kinney-tailwind--pulse-and-loading-indicator-patterns.json","/book/kinney/tailwind/screen-reader-support/":"quizzes/kinney-tailwind--screen-reader-support.json","/book/kinney/tailwind/spacing-and-dividing-utilities/":"quizzes/kinney-tailwind--spacing-and-dividing-utilities.json","/book/kinney/tailwind/starting-style/":"quizzes/kinney-tailwind--starting-style.json","/book/kinney/tailwind/state-variants/":"quizzes/kinney-tailwind--state-variants.json","/book/kinney/tailwind/styling-form-state/":"quizzes/kinney-tailwind--styling-form-state.json","/book/kinney/tailwind/tailwind-4/":"quizzes/kinney-tailwind--tailwind-4.json","/book/kinney/tailwind/tailwind-anti-patterns/":"quizzes/kinney-tailwind--tailwind-anti-patterns.json","/book/kinney/tailwind/tailwind-best-practices/":"quizzes/kinney-tailwind--tailwind-best-practices.json","/book/kinney/tailwind/tailwind-color-schemes/":"quizzes/kinney-tailwind--tailwind-color-schemes.json","/book/kinney/tailwind/tailwind-oxide/":"quizzes/kinney-tailwind--tailwind-oxide.json","/book/kinney/tailwind/tailwind-plugins/":"quizzes/kinney-tailwind--tailwind-plugins.json","/book/kinney/tailwind/tailwind-transform/":"quizzes/kinney-tailwind--tailwind-transform.json","/book/kinney/tailwind/tailwind-transition/":"quizzes/kinney-tailwind--tailwind-transition.json","/book/kinney/tailwind/text-styles-and-font-families/":"quizzes/kinney-tailwind--text-styles-and-font-families.json","/book/kinney/tailwind/theme-customization/":"quizzes/kinney-tailwind--theme-customization.json","/book/kinney/tailwind/truncation-and-wrapping/":"quizzes/kinney-tailwind--truncation-and-wrapping.json","/book/kinney/tailwind/user-preference-variants/":"quizzes/kinney-tailwind--user-preference-variants.json","/book/kinney/tailwind/utility-first/":"quizzes/kinney-tailwind--utility-first.json","/book/kinney/testing/accident-counter-solution/":"quizzes/kinney-testing--accident-counter-solution.json","/book/kinney/testing/accident-counter-with-user-event/":"quizzes/kinney-testing--accident-counter-with-user-event.json","/book/kinney/testing/advanced-test-configuration/":"quizzes/kinney-testing--advanced-test-configuration.json","/book/kinney/testing/alternatives-to-using-test-doubles/":"quizzes/kinney-testing--alternatives-to-using-test-doubles.json","/book/kinney/testing/assert-versus-expect/":"quizzes/kinney-testing--assert-versus-expect.json","/book/kinney/testing/asymmetric-matchers-exercise/":"quizzes/kinney-testing--asymmetric-matchers-exercise.json","/book/kinney/testing/asymmetric-matchers-solution/":"quizzes/kinney-testing--asymmetric-matchers-solution.json","/book/kinney/testing/asymmetric-matchers/":"quizzes/kinney-testing--asymmetric-matchers.json","/book/kinney/testing/asymmetric-matching-example/":"quizzes/kinney-testing--asymmetric-matching-example.json","/book/kinney/testing/authentication-example/":"quizzes/kinney-testing--authentication-example.json","/book/kinney/testing/auto-mocking/":"quizzes/kinney-testing--auto-mocking.json","/book/kinney/testing/basic-math-exercise-walkthrough/":"quizzes/kinney-testing--basic-math-exercise-walkthrough.json","/book/kinney/testing/basic-math/":"quizzes/kinney-testing--basic-math.json","/book/kinney/testing/beyond-strict-equality/":"quizzes/kinney-testing--beyond-strict-equality.json","/book/kinney/testing/clearing-restoring-and-resetting-mocks/":"quizzes/kinney-testing--clearing-restoring-and-resetting-mocks.json","/book/kinney/testing/code-coverage/":"quizzes/kinney-testing--code-coverage.json","/book/kinney/testing/continuous-integration/":"quizzes/kinney-testing--continuous-integration.json","/book/kinney/testing/cross-browser-testing-with-playwright/":"quizzes/kinney-testing--cross-browser-testing-with-playwright.json","/book/kinney/testing/custom-matchers/":"quizzes/kinney-testing--custom-matchers.json","/book/kinney/testing/debugging-vitest-tests/":"quizzes/kinney-testing--debugging-vitest-tests.json","/book/kinney/testing/dependency-injection/":"quizzes/kinney-testing--dependency-injection.json","/book/kinney/testing/differences-between-jest-and-vitest/":"quizzes/kinney-testing--differences-between-jest-and-vitest.json","/book/kinney/testing/error-handling-and-edge-case-testing/":"quizzes/kinney-testing--error-handling-and-edge-case-testing.json","/book/kinney/testing/exercise-add-timestamp/":"quizzes/kinney-testing--exercise-add-timestamp.json","/book/kinney/testing/filtering-tests/":"quizzes/kinney-testing--filtering-tests.json","/book/kinney/testing/fire-event-events/":"quizzes/kinney-testing--fire-event-events.json","/book/kinney/testing/guess-the-number-example/":"quizzes/kinney-testing--guess-the-number-example.json","/book/kinney/testing/guessing-game-solution/":"quizzes/kinney-testing--guessing-game-solution.json","/book/kinney/testing/how-tests-work/":"quizzes/kinney-testing--how-tests-work.json","/book/kinney/testing/in-source-testing/":"quizzes/kinney-testing--in-source-testing.json","/book/kinney/testing/index/":"quizzes/kinney-testing--index.json","/book/kinney/testing/mock-spy-secret-input-example/":"quizzes/kinney-testing--mock-spy-secret-input-example.json","/book/kinney/testing/mocking-best-practices/":"quizzes/kinney-testing--mocking-best-practices.json","/book/kinney/testing/mocking-dependencies/":"quizzes/kinney-testing--mocking-dependencies.json","/book/kinney/testing/mocking-dom-methods/":"quizzes/kinney-testing--mocking-dom-methods.json","/book/kinney/testing/mocking-environment-variables/":"quizzes/kinney-testing--mocking-environment-variables.json","/book/kinney/testing/mocking-fetch-and-network-requests/":"quizzes/kinney-testing--mocking-fetch-and-network-requests.json","/book/kinney/testing/mocking-the-file-system/":"quizzes/kinney-testing--mocking-the-file-system.json","/book/kinney/testing/mocking-time/":"quizzes/kinney-testing--mocking-time.json","/book/kinney/testing/mocks/":"quizzes/kinney-testing--mocks.json","/book/kinney/testing/organizing-and-annotating-tests/":"quizzes/kinney-testing--organizing-and-annotating-tests.json","/book/kinney/testing/overriding-object-properties/":"quizzes/kinney-testing--overriding-object-properties.json","/book/kinney/testing/parallelizing-tests/":"quizzes/kinney-testing--parallelizing-tests.json","/book/kinney/testing/parameterizing-tests/":"quizzes/kinney-testing--parameterizing-tests.json","/book/kinney/testing/running-tests-for-related-files/":"quizzes/kinney-testing--running-tests-for-related-files.json","/book/kinney/testing/running-tests/":"quizzes/kinney-testing--running-tests.json","/book/kinney/testing/setting-up-and-tearing-down-with-hooks/":"quizzes/kinney-testing--setting-up-and-tearing-down-with-hooks.json","/book/kinney/testing/snapshot-test-alternatives/":"quizzes/kinney-testing--snapshot-test-alternatives.json","/book/kinney/testing/snapshot-test-maintenance/":"quizzes/kinney-testing--snapshot-test-maintenance.json","/book/kinney/testing/snapshot-testing/":"quizzes/kinney-testing--snapshot-testing.json","/book/kinney/testing/spies/":"quizzes/kinney-testing--spies.json","/book/kinney/testing/strategies-for-testing-conditional-logic/":"quizzes/kinney-testing--strategies-for-testing-conditional-logic.json","/book/kinney/testing/structure-of-a-unit-test/":"quizzes/kinney-testing--structure-of-a-unit-test.json","/book/kinney/testing/stubs/":"quizzes/kinney-testing--stubs.json","/book/kinney/testing/task-list-example/":"quizzes/kinney-testing--task-list-example.json","/book/kinney/testing/test-context/":"quizzes/kinney-testing--test-context.json","/book/kinney/testing/test-doubles/":"quizzes/kinney-testing--test-doubles.json","/book/kinney/testing/test-driven-development/":"quizzes/kinney-testing--test-driven-development.json","/book/kinney/testing/test-runners-and-assertion-libraries/":"quizzes/kinney-testing--test-runners-and-assertion-libraries.json","/book/kinney/testing/testing-a-reducer-solution/":"quizzes/kinney-testing--testing-a-reducer-solution.json","/book/kinney/testing/testing-asynchronous-code/":"quizzes/kinney-testing--testing-asynchronous-code.json","/book/kinney/testing/testing-asynchronous-errors/":"quizzes/kinney-testing--testing-asynchronous-errors.json","/book/kinney/testing/testing-for-errors-exercise/":"quizzes/kinney-testing--testing-for-errors-exercise.json","/book/kinney/testing/testing-function-arguments/":"quizzes/kinney-testing--testing-function-arguments.json","/book/kinney/testing/testing-library-matchers/":"quizzes/kinney-testing--testing-library-matchers.json","/book/kinney/testing/testing-library-solution/":"quizzes/kinney-testing--testing-library-solution.json","/book/kinney/testing/testing-library/":"quizzes/kinney-testing--testing-library.json","/book/kinney/testing/testing-local-storage/":"quizzes/kinney-testing--testing-local-storage.json","/book/kinney/testing/testing-promises/":"quizzes/kinney-testing--testing-promises.json","/book/kinney/testing/testing-the-dom-example/":"quizzes/kinney-testing--testing-the-dom-example.json","/book/kinney/testing/testing-the-dom/":"quizzes/kinney-testing--testing-the-dom.json","/book/kinney/testing/testing-with-mock-service-worker/":"quizzes/kinney-testing--testing-with-mock-service-worker.json","/book/kinney/testing/the-basics/":"quizzes/kinney-testing--the-basics.json","/book/kinney/testing/tic-tac-toe-example/":"quizzes/kinney-testing--tic-tac-toe-example.json","/book/kinney/testing/types-of-tests/":"quizzes/kinney-testing--types-of-tests.json","/book/kinney/testing/unhappy-path/":"quizzes/kinney-testing--unhappy-path.json","/book/kinney/testing/user-event/":"quizzes/kinney-testing--user-event.json","/book/kinney/testing/vitest-hooks-solution/":"quizzes/kinney-testing--vitest-hooks-solution.json","/book/kinney/testing/vitest-reporters/":"quizzes/kinney-testing--vitest-reporters.json","/book/kinney/testing/vitests-hooks-exercise/":"quizzes/kinney-testing--vitests-hooks-exercise.json","/book/kinney/testing/you-dont-need-perfect-code-coverage/":"quizzes/kinney-testing--you-dont-need-perfect-code-coverage.json","/book/kinney/visual-studio-code/advanced-debugging-techniques/":"quizzes/kinney-visual-studio-code--advanced-debugging-techniques.json","/book/kinney/visual-studio-code/advanced-snippet-techniques-vscode/":"quizzes/kinney-visual-studio-code--advanced-snippet-techniques-vscode.json","/book/kinney/visual-studio-code/building-a-simple-vscode-extension/":"quizzes/kinney-visual-studio-code--building-a-simple-vscode-extension.json","/book/kinney/visual-studio-code/built-in-problem-matchers/":"quizzes/kinney-visual-studio-code--built-in-problem-matchers.json","/book/kinney/visual-studio-code/compound-tasks-vscode/":"quizzes/kinney-visual-studio-code--compound-tasks-vscode.json","/book/kinney/visual-studio-code/creating-a-multi-root-workspace/":"quizzes/kinney-visual-studio-code--creating-a-multi-root-workspace.json","/book/kinney/visual-studio-code/debugging-running-node-processes/":"quizzes/kinney-visual-studio-code--debugging-running-node-processes.json","/book/kinney/visual-studio-code/debugging-web-applications/":"quizzes/kinney-visual-studio-code--debugging-web-applications.json","/book/kinney/visual-studio-code/dev-containers-and-dockerfiles/":"quizzes/kinney-visual-studio-code--dev-containers-and-dockerfiles.json","/book/kinney/visual-studio-code/editing-settings-through-json/":"quizzes/kinney-visual-studio-code--editing-settings-through-json.json","/book/kinney/visual-studio-code/editing-settings-through-the-vs-code-ui/":"quizzes/kinney-visual-studio-code--editing-settings-through-the-vs-code-ui.json","/book/kinney/visual-studio-code/exploring-devcontainer-json/":"quizzes/kinney-visual-studio-code--exploring-devcontainer-json.json","/book/kinney/visual-studio-code/favorite-vs-code-extensions/":"quizzes/kinney-visual-studio-code--favorite-vs-code-extensions.json","/book/kinney/visual-studio-code/favorite-vs-code-settings/":"quizzes/kinney-visual-studio-code--favorite-vs-code-settings.json","/book/kinney/visual-studio-code/index/":"quizzes/kinney-visual-studio-code--index.json","/book/kinney/visual-studio-code/keybindings-for-snippets-vscode/":"quizzes/kinney-visual-studio-code--keybindings-for-snippets-vscode.json","/book/kinney/visual-studio-code/keybindings/":"quizzes/kinney-visual-studio-code--keybindings.json","/book/kinney/visual-studio-code/launch-config/":"quizzes/kinney-visual-studio-code--launch-config.json","/book/kinney/visual-studio-code/more-on-multi-root-namespaces/":"quizzes/kinney-visual-studio-code--more-on-multi-root-namespaces.json","/book/kinney/visual-studio-code/multi-root-workspaces/":"quizzes/kinney-visual-studio-code--multi-root-workspaces.json","/book/kinney/visual-studio-code/multiple-cursors-with-find-and-replace/":"quizzes/kinney-visual-studio-code--multiple-cursors-with-find-and-replace.json","/book/kinney/visual-studio-code/navigating-vscode/":"quizzes/kinney-visual-studio-code--navigating-vscode.json","/book/kinney/visual-studio-code/personalizing-dev-containers/":"quizzes/kinney-visual-studio-code--personalizing-dev-containers.json","/book/kinney/visual-studio-code/placeholders-and-variables-in-vscode-snippets/":"quizzes/kinney-visual-studio-code--placeholders-and-variables-in-vscode-snippets.json","/book/kinney/visual-studio-code/prebuilt-dev-containers-in-vscode/":"quizzes/kinney-visual-studio-code--prebuilt-dev-containers-in-vscode.json","/book/kinney/visual-studio-code/refactoring-in-vscode/":"quizzes/kinney-visual-studio-code--refactoring-in-vscode.json","/book/kinney/visual-studio-code/search-and-replace-vscode/":"quizzes/kinney-visual-studio-code--search-and-replace-vscode.json","/book/kinney/visual-studio-code/setting-up-dev-containers/":"quizzes/kinney-visual-studio-code--setting-up-dev-containers.json","/book/kinney/visual-studio-code/settings-precedence-vscode/":"quizzes/kinney-visual-studio-code--settings-precedence-vscode.json","/book/kinney/visual-studio-code/settings-profiles-vscode/":"quizzes/kinney-visual-studio-code--settings-profiles-vscode.json","/book/kinney/visual-studio-code/settings-via-env-vars-vscode/":"quizzes/kinney-visual-studio-code--settings-via-env-vars-vscode.json","/book/kinney/visual-studio-code/snippets-libraries-and-extensions/":"quizzes/kinney-visual-studio-code--snippets-libraries-and-extensions.json","/book/kinney/visual-studio-code/snippets-regex/":"quizzes/kinney-visual-studio-code--snippets-regex.json","/book/kinney/visual-studio-code/using-dev-containers-in-vscode/":"quizzes/kinney-visual-studio-code--using-dev-containers-in-vscode.json","/book/kinney/visual-studio-code/vscode-command-palette/":"quizzes/kinney-visual-studio-code--vscode-command-palette.json","/book/kinney/visual-studio-code/vscode-debugging-basics/":"quizzes/kinney-visual-studio-code--vscode-debugging-basics.json","/book/kinney/visual-studio-code/vscode-dev-containers/":"quizzes/kinney-visual-studio-code--vscode-dev-containers.json","/book/kinney/visual-studio-code/vscode-editor-layout/":"quizzes/kinney-visual-studio-code--vscode-editor-layout.json","/book/kinney/visual-studio-code/vscode-emmet-exercises/":"quizzes/kinney-visual-studio-code--vscode-emmet-exercises.json","/book/kinney/visual-studio-code/vscode-emmet-solutions/":"quizzes/kinney-visual-studio-code--vscode-emmet-solutions.json","/book/kinney/visual-studio-code/vscode-emmet/":"quizzes/kinney-visual-studio-code--vscode-emmet.json","/book/kinney/visual-studio-code/vscode-extension-scaffold/":"quizzes/kinney-visual-studio-code--vscode-extension-scaffold.json","/book/kinney/visual-studio-code/vscode-integrated-terminal/":"quizzes/kinney-visual-studio-code--vscode-integrated-terminal.json","/book/kinney/visual-studio-code/vscode-keyboard-shortcuts/":"quizzes/kinney-visual-studio-code--vscode-keyboard-shortcuts.json","/book/kinney/visual-studio-code/vscode-multiple-cursors/":"quizzes/kinney-visual-studio-code--vscode-multiple-cursors.json","/book/kinney/visual-studio-code/vscode-regular-expressionist/":"quizzes/kinney-visual-studio-code--vscode-regular-expressionist.json","/book/kinney/visual-studio-code/vscode-settings-for-managing-files/":"quizzes/kinney-visual-studio-code--vscode-settings-for-managing-files.json","/book/kinney/visual-studio-code/vscode-snippet-exercises/":"quizzes/kinney-visual-studio-code--vscode-snippet-exercises.json","/book/kinney/visual-studio-code/vscode-snippets-solutions/":"quizzes/kinney-visual-studio-code--vscode-snippets-solutions.json","/book/kinney/visual-studio-code/vscode-snippets/":"quizzes/kinney-visual-studio-code--vscode-snippets.json","/book/kinney/visual-studio-code/vscode-source-control/":"quizzes/kinney-visual-studio-code--vscode-source-control.json","/book/kinney/visual-studio-code/vscode-task-examples/":"quizzes/kinney-visual-studio-code--vscode-task-examples.json","/book/kinney/visual-studio-code/vscode-tasks-tips-and-tricks/":"quizzes/kinney-visual-studio-code--vscode-tasks-tips-and-tricks.json","/book/kinney/visual-studio-code/vscode-tasks/":"quizzes/kinney-visual-studio-code--vscode-tasks.json","/book/kinney/visual-studio-code/working-with-dev-containers/":"quizzes/kinney-visual-studio-code--working-with-dev-containers.json","/book/kinney/web-security/index/":"quizzes/kinney-web-security--index.json","/book/learn-ocaml/arithmetic/index/":"quizzes/learn-ocaml-arithmetic--index.json","/book/learn-ocaml/arrays/index/":"quizzes/learn-ocaml-arrays--index.json","/book/learn-ocaml/disjoint-sets/index/":"quizzes/learn-ocaml-disjoint-sets--index.json","/book/learn-ocaml/dynamic-programming/index/":"quizzes/learn-ocaml-dynamic-programming--index.json","/book/learn-ocaml/first-steps/index/":"quizzes/learn-ocaml-first-steps--index.json","/book/learn-ocaml/frontmatter/index/":"quizzes/learn-ocaml-frontmatter--index.json","/book/learn-ocaml/graph-algorithms/index/":"quizzes/learn-ocaml-graph-algorithms--index.json","/book/learn-ocaml/graphs/index/":"quizzes/learn-ocaml-graphs--index.json","/book/learn-ocaml/ocaml-concepts/index/":"quizzes/learn-ocaml-ocaml-concepts--index.json","/book/learn-ocaml/preface/index/":"quizzes/learn-ocaml-preface--index.json","/book/learn-ocaml/queues/index/":"quizzes/learn-ocaml-queues--index.json","/book/learn-ocaml/sets-and-dictionaries/index/":"quizzes/learn-ocaml-sets-and-dictionaries--index.json","/book/learn-ocaml/sorting/index/":"quizzes/learn-ocaml-sorting--index.json","/book/learn-ocaml/working-environment/index/":"quizzes/learn-ocaml-working-environment--index.json","/book/learn-ocaml/zippers/index/":"quizzes/learn-ocaml-zippers--index.json","/book/learn-ocaml/references/index/":"quizzes/learn-ocaml-references--index.json","/book/mathematics-for-cs/ch01-what-is-a-proof/index/":"quizzes/mathematics-for-cs-ch01-what-is-a-proof--index.json","/book/mathematics-for-cs/ch01-what-is-a-proof/sec-axiomatic-method/":"quizzes/mathematics-for-cs-ch01-what-is-a-proof--sec-axiomatic-method.json","/book/mathematics-for-cs/ch01-what-is-a-proof/sec-good-proofs/":"quizzes/mathematics-for-cs-ch01-what-is-a-proof--sec-good-proofs.json","/book/mathematics-for-cs/ch01-what-is-a-proof/sec-our-axioms/":"quizzes/mathematics-for-cs-ch01-what-is-a-proof--sec-our-axioms.json","/book/mathematics-for-cs/ch01-what-is-a-proof/sec-predicates/":"quizzes/mathematics-for-cs-ch01-what-is-a-proof--sec-predicates.json","/book/mathematics-for-cs/ch01-what-is-a-proof/sec-proof-by-cases/":"quizzes/mathematics-for-cs-ch01-what-is-a-proof--sec-proof-by-cases.json","/book/mathematics-for-cs/ch01-what-is-a-proof/sec-proof-by-contradiction/":"quizzes/mathematics-for-cs-ch01-what-is-a-proof--sec-proof-by-contradiction.json","/book/mathematics-for-cs/ch01-what-is-a-proof/sec-propositions/":"quizzes/mathematics-for-cs-ch01-what-is-a-proof--sec-propositions.json","/book/mathematics-for-cs/ch01-what-is-a-proof/sec-proving-iff/":"quizzes/mathematics-for-cs-ch01-what-is-a-proof--sec-proving-iff.json","/book/mathematics-for-cs/ch01-what-is-a-proof/sec-proving-implication/":"quizzes/mathematics-for-cs-ch01-what-is-a-proof--sec-proving-implication.json","/book/mathematics-for-cs/ch02-well-ordering/index/":"quizzes/mathematics-for-cs-ch02-well-ordering--index.json","/book/mathematics-for-cs/ch02-well-ordering/sec-factoring-into-primes/":"quizzes/mathematics-for-cs-ch02-well-ordering--sec-factoring-into-primes.json","/book/mathematics-for-cs/ch02-well-ordering/sec-template-for-wop-proofs/":"quizzes/mathematics-for-cs-ch02-well-ordering--sec-template-for-wop-proofs.json","/book/mathematics-for-cs/ch02-well-ordering/sec-well-ordered-sets/":"quizzes/mathematics-for-cs-ch02-well-ordering--sec-well-ordered-sets.json","/book/mathematics-for-cs/ch02-well-ordering/sec-well-ordering-proofs/":"quizzes/mathematics-for-cs-ch02-well-ordering--sec-well-ordering-proofs.json","/book/mathematics-for-cs/ch03-logical-formulas/index/":"quizzes/mathematics-for-cs-ch03-logical-formulas--index.json","/book/mathematics-for-cs/ch03-logical-formulas/sec-algebra-of-propositions/":"quizzes/mathematics-for-cs-ch03-logical-formulas--sec-algebra-of-propositions.json","/book/mathematics-for-cs/ch03-logical-formulas/sec-equivalence-and-validity/":"quizzes/mathematics-for-cs-ch03-logical-formulas--sec-equivalence-and-validity.json","/book/mathematics-for-cs/ch03-logical-formulas/sec-predicate-formulas/":"quizzes/mathematics-for-cs-ch03-logical-formulas--sec-predicate-formulas.json","/book/mathematics-for-cs/ch03-logical-formulas/sec-propositional-logic-in-programs/":"quizzes/mathematics-for-cs-ch03-logical-formulas--sec-propositional-logic-in-programs.json","/book/mathematics-for-cs/ch03-logical-formulas/sec-propositions-from-propositions/":"quizzes/mathematics-for-cs-ch03-logical-formulas--sec-propositions-from-propositions.json","/book/mathematics-for-cs/ch03-logical-formulas/sec-sat-problem/":"quizzes/mathematics-for-cs-ch03-logical-formulas--sec-sat-problem.json","/book/mathematics-for-cs/ch04-math-data-types/index/":"quizzes/mathematics-for-cs-ch04-math-data-types--index.json","/book/mathematics-for-cs/ch04-math-data-types/sec-binary-relations/":"quizzes/mathematics-for-cs-ch04-math-data-types--sec-binary-relations.json","/book/mathematics-for-cs/ch04-math-data-types/sec-finite-cardinality/":"quizzes/mathematics-for-cs-ch04-math-data-types--sec-finite-cardinality.json","/book/mathematics-for-cs/ch04-math-data-types/sec-functions/":"quizzes/mathematics-for-cs-ch04-math-data-types--sec-functions.json","/book/mathematics-for-cs/ch04-math-data-types/sec-sequences/":"quizzes/mathematics-for-cs-ch04-math-data-types--sec-sequences.json","/book/mathematics-for-cs/ch04-math-data-types/sec-sets/":"quizzes/mathematics-for-cs-ch04-math-data-types--sec-sets.json","/book/mathematics-for-cs/ch05-induction/index/":"quizzes/mathematics-for-cs-ch05-induction--index.json","/book/mathematics-for-cs/ch05-induction/sec-a-clean-writeup/":"quizzes/mathematics-for-cs-ch05-induction--sec-a-clean-writeup.json","/book/mathematics-for-cs/ch05-induction/sec-a-familiar-example/":"quizzes/mathematics-for-cs-ch05-induction--sec-a-familiar-example.json","/book/mathematics-for-cs/ch05-induction/sec-a-faulty-induction-proof/":"quizzes/mathematics-for-cs-ch05-induction--sec-a-faulty-induction-proof.json","/book/mathematics-for-cs/ch05-induction/sec-a-more-challenging-example/":"quizzes/mathematics-for-cs-ch05-induction--sec-a-more-challenging-example.json","/book/mathematics-for-cs/ch05-induction/sec-a-template-for-induction-proofs/":"quizzes/mathematics-for-cs-ch05-induction--sec-a-template-for-induction-proofs.json","/book/mathematics-for-cs/ch05-induction/sec-fibonacci-numbers/":"quizzes/mathematics-for-cs-ch05-induction--sec-fibonacci-numbers.json","/book/mathematics-for-cs/ch05-induction/sec-making-change/":"quizzes/mathematics-for-cs-ch05-induction--sec-making-change.json","/book/mathematics-for-cs/ch05-induction/sec-ordinary-induction/":"quizzes/mathematics-for-cs-ch05-induction--sec-ordinary-induction.json","/book/mathematics-for-cs/ch05-induction/sec-products-of-primes/":"quizzes/mathematics-for-cs-ch05-induction--sec-products-of-primes.json","/book/mathematics-for-cs/ch05-induction/sec-strong-induction/":"quizzes/mathematics-for-cs-ch05-induction--sec-strong-induction.json","/book/mathematics-for-cs/ch05-induction/sec-strong-vs-induction-vs-well-ordering/":"quizzes/mathematics-for-cs-ch05-induction--sec-strong-vs-induction-vs-well-ordering.json","/book/mathematics-for-cs/ch05-induction/sec-the-stacking-game/":"quizzes/mathematics-for-cs-ch05-induction--sec-the-stacking-game.json","/book/mathematics-for-cs/ch06-state-machines/index/":"quizzes/mathematics-for-cs-ch06-state-machines--index.json","/book/mathematics-for-cs/ch06-state-machines/sec-a-southeast-jumping-robot/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-a-southeast-jumping-robot.json","/book/mathematics-for-cs/ch06-state-machines/sec-applications/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-applications.json","/book/mathematics-for-cs/ch06-state-machines/sec-derived-variables/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-derived-variables.json","/book/mathematics-for-cs/ch06-state-machines/sec-especially-the-men/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-especially-the-men.json","/book/mathematics-for-cs/ch06-state-machines/sec-partial-correctness-and-termination/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-partial-correctness-and-termination.json","/book/mathematics-for-cs/ch06-state-machines/sec-statement-of-the-invariant-principle/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-statement-of-the-invariant-principle.json","/book/mathematics-for-cs/ch06-state-machines/sec-states-and-transitions/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-states-and-transitions.json","/book/mathematics-for-cs/ch06-state-machines/sec-termination-with-well-ordered-sets/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-termination-with-well-ordered-sets.json","/book/mathematics-for-cs/ch06-state-machines/sec-the-die-hard-example/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-the-die-hard-example.json","/book/mathematics-for-cs/ch06-state-machines/sec-the-invariant-principle/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-the-invariant-principle.json","/book/mathematics-for-cs/ch06-state-machines/sec-the-stable-marriage-problem/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-the-stable-marriage-problem.json","/book/mathematics-for-cs/ch06-state-machines/sec-there-is-a-marriage-day/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-there-is-a-marriage-day.json","/book/mathematics-for-cs/ch06-state-machines/sec-they-all-live-happily-ever-after/":"quizzes/mathematics-for-cs-ch06-state-machines--sec-they-all-live-happily-ever-after.json","/book/mathematics-for-cs/ch07-recursive-data-types/index/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--index.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-arithmetic-expressions/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-arithmetic-expressions.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-avl-trees/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-avl-trees.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-binary-branching/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-binary-branching.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-binary-trees/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-binary-trees.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-depth-versus-size/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-depth-versus-size.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-evaluation-and-substitution/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-evaluation-and-substitution.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-fundamental-theorem-for-win-lose-games/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-fundamental-theorem-for-win-lose-games.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-game-strategies/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-game-strategies.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-games-as-a-recursive-data-type/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-games-as-a-recursive-data-type.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-ill-formed-function-definitions/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-ill-formed-function-definitions.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-induction-in-computer-science/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-induction-in-computer-science.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-insertions-into-avl-trees/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-insertions-into-avl-trees.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-number-labels/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-number-labels.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-properties-of-recursive-trees/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-properties-of-recursive-trees.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-recursive-definitions-and-structural-induction/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-recursive-definitions-and-structural-induction.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-recursive-functions-on-nonnegative-integers/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-recursive-functions-on-nonnegative-integers.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-search-trees/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-search-trees.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-some-standard-recursive-functions/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-some-standard-recursive-functions.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-strings-of-matched-brackets/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-strings-of-matched-brackets.json","/book/mathematics-for-cs/ch07-recursive-data-types/sec-structural-induction/":"quizzes/mathematics-for-cs-ch07-recursive-data-types--sec-structural-induction.json","/book/mathematics-for-cs/ch08-infinite-sets/index/":"quizzes/mathematics-for-cs-ch08-infinite-sets--index.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-avoiding-russells-paradox/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-avoiding-russells-paradox.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-countable-sets/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-countable-sets.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-diagonal-argument/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-diagonal-argument.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-does-all-this-really-work/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-does-all-this-really-work.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-infinite-cardinality/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-infinite-cardinality.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-infinity-is-different/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-infinity-is-different.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-large-infinities-in-computer-science/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-large-infinities-in-computer-science.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-logic-of-sets/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-logic-of-sets.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-more-countable-and-uncountable-sets/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-more-countable-and-uncountable-sets.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-power-sets-strictly-bigger/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-power-sets-strictly-bigger.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-the-halting-problem/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-the-halting-problem.json","/book/mathematics-for-cs/ch08-infinite-sets/sec-zfc-axioms/":"quizzes/mathematics-for-cs-ch08-infinite-sets--sec-zfc-axioms.json","/book/mathematics-for-cs/ch09-number-theory/index/":"quizzes/mathematics-for-cs-ch09-number-theory--index.json","/book/mathematics-for-cs/ch09-number-theory/sec-alan-turing/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-alan-turing.json","/book/mathematics-for-cs/ch09-number-theory/sec-breaking-turings-code-version-1/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-breaking-turings-code-version-1.json","/book/mathematics-for-cs/ch09-number-theory/sec-breaking-turings-code-version-2/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-breaking-turings-code-version-2.json","/book/mathematics-for-cs/ch09-number-theory/sec-computing-eulers-function/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-computing-eulers-function.json","/book/mathematics-for-cs/ch09-number-theory/sec-decrypting-version-2/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-decrypting-version-2.json","/book/mathematics-for-cs/ch09-number-theory/sec-die-hard/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-die-hard.json","/book/mathematics-for-cs/ch09-number-theory/sec-divisibility/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-divisibility.json","/book/mathematics-for-cs/ch09-number-theory/sec-euclids-algorithm/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-euclids-algorithm.json","/book/mathematics-for-cs/ch09-number-theory/sec-eulers-theorem/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-eulers-theorem.json","/book/mathematics-for-cs/ch09-number-theory/sec-fundamental-theorem-of-arithmetic/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-fundamental-theorem-of-arithmetic.json","/book/mathematics-for-cs/ch09-number-theory/sec-modular-arithmetic/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-modular-arithmetic.json","/book/mathematics-for-cs/ch09-number-theory/sec-multiplicative-inverses-and-cancelling/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-multiplicative-inverses-and-cancelling.json","/book/mathematics-for-cs/ch09-number-theory/sec-one-solution-for-all-water-jug-problems/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-one-solution-for-all-water-jug-problems.json","/book/mathematics-for-cs/ch09-number-theory/sec-prime-mysteries/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-prime-mysteries.json","/book/mathematics-for-cs/ch09-number-theory/sec-properties-of-the-gcd/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-properties-of-the-gcd.json","/book/mathematics-for-cs/ch09-number-theory/sec-proving-unique-factorization/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-proving-unique-factorization.json","/book/mathematics-for-cs/ch09-number-theory/sec-remainder-arithmetic/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-remainder-arithmetic.json","/book/mathematics-for-cs/ch09-number-theory/sec-rsa-public-key-encryption/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-rsa-public-key-encryption.json","/book/mathematics-for-cs/ch09-number-theory/sec-the-pulverizer/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-the-pulverizer.json","/book/mathematics-for-cs/ch09-number-theory/sec-the-ring-zn/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-the-ring-zn.json","/book/mathematics-for-cs/ch09-number-theory/sec-turing-postscript/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-turing-postscript.json","/book/mathematics-for-cs/ch09-number-theory/sec-turings-code-version-1/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-turings-code-version-1.json","/book/mathematics-for-cs/ch09-number-theory/sec-turings-code-version-2/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-turings-code-version-2.json","/book/mathematics-for-cs/ch09-number-theory/sec-what-has-sat-got-to-do-with-it/":"quizzes/mathematics-for-cs-ch09-number-theory--sec-what-has-sat-got-to-do-with-it.json","/book/mathematics-for-cs/ch10-directed-graphs/index/":"quizzes/mathematics-for-cs-ch10-directed-graphs--index.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-adjacency-matrices/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-adjacency-matrices.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-dags-and-scheduling/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-dags-and-scheduling.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-equivalence-relations/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-equivalence-relations.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-linear-orders/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-linear-orders.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-partial-orders/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-partial-orders.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-product-orders/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-product-orders.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-references/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-references.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-representing-partial-orders/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-representing-partial-orders.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-summary-of-relational-properties/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-summary-of-relational-properties.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-vertex-degrees/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-vertex-degrees.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-walk-relations/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-walk-relations.json","/book/mathematics-for-cs/ch10-directed-graphs/sec-walks-and-paths/":"quizzes/mathematics-for-cs-ch10-directed-graphs--sec-walks-and-paths.json","/book/mathematics-for-cs/ch11-communication-networks/index/":"quizzes/mathematics-for-cs-ch11-communication-networks--index.json","/book/mathematics-for-cs/ch11-communication-networks/sec-network-designs/":"quizzes/mathematics-for-cs-ch11-communication-networks--sec-network-designs.json","/book/mathematics-for-cs/ch11-communication-networks/sec-routing-measures/":"quizzes/mathematics-for-cs-ch11-communication-networks--sec-routing-measures.json","/book/mathematics-for-cs/ch11-communication-networks/sec-routing/":"quizzes/mathematics-for-cs-ch11-communication-networks--sec-routing.json","/book/mathematics-for-cs/ch12-simple-graphs/index/":"quizzes/mathematics-for-cs-ch12-simple-graphs--index.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-bipartite-graphs-and-matchings/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-bipartite-graphs-and-matchings.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-coloring/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-coloring.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-connectivity/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-connectivity.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-forests-and-trees/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-forests-and-trees.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-isomorphism/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-isomorphism.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-k-connected-graphs/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-k-connected-graphs.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-references/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-references.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-sexual-demographics-in-america/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-sexual-demographics-in-america.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-some-common-graphs/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-some-common-graphs.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-special-walks-and-tours/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-special-walks-and-tours.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-vertex-adjacency-and-degrees/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-vertex-adjacency-and-degrees.json","/book/mathematics-for-cs/ch12-simple-graphs/sec-walks-in-simple-graphs/":"quizzes/mathematics-for-cs-ch12-simple-graphs--sec-walks-in-simple-graphs.json","/book/mathematics-for-cs/ch13-planar-graphs/index/":"quizzes/mathematics-for-cs-ch13-planar-graphs--index.json","/book/mathematics-for-cs/ch13-planar-graphs/sec-another-characterization/":"quizzes/mathematics-for-cs-ch13-planar-graphs--sec-another-characterization.json","/book/mathematics-for-cs/ch13-planar-graphs/sec-bounding-the-number-of-edges/":"quizzes/mathematics-for-cs-ch13-planar-graphs--sec-bounding-the-number-of-edges.json","/book/mathematics-for-cs/ch13-planar-graphs/sec-classifying-polyhedra/":"quizzes/mathematics-for-cs-ch13-planar-graphs--sec-classifying-polyhedra.json","/book/mathematics-for-cs/ch13-planar-graphs/sec-coloring-planar-graphs/":"quizzes/mathematics-for-cs-ch13-planar-graphs--sec-coloring-planar-graphs.json","/book/mathematics-for-cs/ch13-planar-graphs/sec-definitions-of-planar-graphs/":"quizzes/mathematics-for-cs-ch13-planar-graphs--sec-definitions-of-planar-graphs.json","/book/mathematics-for-cs/ch13-planar-graphs/sec-drawing-graphs-in-the-plane/":"quizzes/mathematics-for-cs-ch13-planar-graphs--sec-drawing-graphs-in-the-plane.json","/book/mathematics-for-cs/ch13-planar-graphs/sec-eulers-formula/":"quizzes/mathematics-for-cs-ch13-planar-graphs--sec-eulers-formula.json","/book/mathematics-for-cs/ch13-planar-graphs/sec-returning-to-k5-and-k33/":"quizzes/mathematics-for-cs-ch13-planar-graphs--sec-returning-to-k5-and-k33.json","/book/mathematics-for-cs/ch14-sums-asymptotics/index/":"quizzes/mathematics-for-cs-ch14-sums-asymptotics--index.json","/book/mathematics-for-cs/ch14-sums-asymptotics/sec-approximating-sums/":"quizzes/mathematics-for-cs-ch14-sums-asymptotics--sec-approximating-sums.json","/book/mathematics-for-cs/ch14-sums-asymptotics/sec-asymptotic-notation/":"quizzes/mathematics-for-cs-ch14-sums-asymptotics--sec-asymptotic-notation.json","/book/mathematics-for-cs/ch14-sums-asymptotics/sec-double-sums/":"quizzes/mathematics-for-cs-ch14-sums-asymptotics--sec-double-sums.json","/book/mathematics-for-cs/ch14-sums-asymptotics/sec-hanging-out-over-the-edge/":"quizzes/mathematics-for-cs-ch14-sums-asymptotics--sec-hanging-out-over-the-edge.json","/book/mathematics-for-cs/ch14-sums-asymptotics/sec-products/":"quizzes/mathematics-for-cs-ch14-sums-asymptotics--sec-products.json","/book/mathematics-for-cs/ch14-sums-asymptotics/sec-sums-of-powers/":"quizzes/mathematics-for-cs-ch14-sums-asymptotics--sec-sums-of-powers.json","/book/mathematics-for-cs/ch14-sums-asymptotics/sec-the-value-of-an-annuity/":"quizzes/mathematics-for-cs-ch14-sums-asymptotics--sec-the-value-of-an-annuity.json","/book/mathematics-for-cs/ch15-cardinality-rules/index/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--index.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-combinatorial-proofs/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-combinatorial-proofs.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-counting-one-thing-by-counting-another/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-counting-one-thing-by-counting-another.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-counting-practice-poker-hands/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-counting-practice-poker-hands.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-counting-sequences/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-counting-sequences.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-counting-subsets/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-counting-subsets.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-inclusion-exclusion/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-inclusion-exclusion.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-references/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-references.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-sequences-with-repetitions/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-sequences-with-repetitions.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-the-division-rule/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-the-division-rule.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-the-generalized-product-rule/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-the-generalized-product-rule.json","/book/mathematics-for-cs/ch15-cardinality-rules/sec-the-pigeonhole-principle/":"quizzes/mathematics-for-cs-ch15-cardinality-rules--sec-the-pigeonhole-principle.json","/book/mathematics-for-cs/ch16-generating-functions/index/":"quizzes/mathematics-for-cs-ch16-generating-functions--index.json","/book/mathematics-for-cs/ch16-generating-functions/sec-counting-with-generating-functions/":"quizzes/mathematics-for-cs-ch16-generating-functions--sec-counting-with-generating-functions.json","/book/mathematics-for-cs/ch16-generating-functions/sec-formal-power-series/":"quizzes/mathematics-for-cs-ch16-generating-functions--sec-formal-power-series.json","/book/mathematics-for-cs/ch16-generating-functions/sec-infinite-series/":"quizzes/mathematics-for-cs-ch16-generating-functions--sec-infinite-series.json","/book/mathematics-for-cs/ch16-generating-functions/sec-partial-fractions/":"quizzes/mathematics-for-cs-ch16-generating-functions--sec-partial-fractions.json","/book/mathematics-for-cs/ch16-generating-functions/sec-references/":"quizzes/mathematics-for-cs-ch16-generating-functions--sec-references.json","/book/mathematics-for-cs/ch16-generating-functions/sec-solving-linear-recurrences/":"quizzes/mathematics-for-cs-ch16-generating-functions--sec-solving-linear-recurrences.json","/book/mathematics-for-cs/ch17-events-probability/index/":"quizzes/mathematics-for-cs-ch17-events-probability--index.json","/book/mathematics-for-cs/ch17-events-probability/sec-lets-make-a-deal/":"quizzes/mathematics-for-cs-ch17-events-probability--sec-lets-make-a-deal.json","/book/mathematics-for-cs/ch17-events-probability/sec-references/":"quizzes/mathematics-for-cs-ch17-events-probability--sec-references.json","/book/mathematics-for-cs/ch17-events-probability/sec-set-theory-and-probability/":"quizzes/mathematics-for-cs-ch17-events-probability--sec-set-theory-and-probability.json","/book/mathematics-for-cs/ch17-events-probability/sec-strange-dice/":"quizzes/mathematics-for-cs-ch17-events-probability--sec-strange-dice.json","/book/mathematics-for-cs/ch17-events-probability/sec-the-birthday-principle/":"quizzes/mathematics-for-cs-ch17-events-probability--sec-the-birthday-principle.json","/book/mathematics-for-cs/ch17-events-probability/sec-the-four-step-method/":"quizzes/mathematics-for-cs-ch17-events-probability--sec-the-four-step-method.json","/book/mathematics-for-cs/ch18-conditional-probability/index/":"quizzes/mathematics-for-cs-ch18-conditional-probability--index.json","/book/mathematics-for-cs/ch18-conditional-probability/sec-definition-and-notation/":"quizzes/mathematics-for-cs-ch18-conditional-probability--sec-definition-and-notation.json","/book/mathematics-for-cs/ch18-conditional-probability/sec-independence/":"quizzes/mathematics-for-cs-ch18-conditional-probability--sec-independence.json","/book/mathematics-for-cs/ch18-conditional-probability/sec-monty-hall-confusion/":"quizzes/mathematics-for-cs-ch18-conditional-probability--sec-monty-hall-confusion.json","/book/mathematics-for-cs/ch18-conditional-probability/sec-mutual-independence/":"quizzes/mathematics-for-cs-ch18-conditional-probability--sec-mutual-independence.json","/book/mathematics-for-cs/ch18-conditional-probability/sec-probability-versus-confidence/":"quizzes/mathematics-for-cs-ch18-conditional-probability--sec-probability-versus-confidence.json","/book/mathematics-for-cs/ch18-conditional-probability/sec-simpsons-paradox/":"quizzes/mathematics-for-cs-ch18-conditional-probability--sec-simpsons-paradox.json","/book/mathematics-for-cs/ch18-conditional-probability/sec-the-four-step-method/":"quizzes/mathematics-for-cs-ch18-conditional-probability--sec-the-four-step-method.json","/book/mathematics-for-cs/ch18-conditional-probability/sec-the-law-of-total-probability/":"quizzes/mathematics-for-cs-ch18-conditional-probability--sec-the-law-of-total-probability.json","/book/mathematics-for-cs/ch18-conditional-probability/sec-why-tree-diagrams-work/":"quizzes/mathematics-for-cs-ch18-conditional-probability--sec-why-tree-diagrams-work.json","/book/mathematics-for-cs/ch19-random-variables/index/":"quizzes/mathematics-for-cs-ch19-random-variables--index.json","/book/mathematics-for-cs/ch19-random-variables/sec-distribution-functions/":"quizzes/mathematics-for-cs-ch19-random-variables--sec-distribution-functions.json","/book/mathematics-for-cs/ch19-random-variables/sec-great-expectations/":"quizzes/mathematics-for-cs-ch19-random-variables--sec-great-expectations.json","/book/mathematics-for-cs/ch19-random-variables/sec-independence/":"quizzes/mathematics-for-cs-ch19-random-variables--sec-independence.json","/book/mathematics-for-cs/ch19-random-variables/sec-linearity-of-expectation/":"quizzes/mathematics-for-cs-ch19-random-variables--sec-linearity-of-expectation.json","/book/mathematics-for-cs/ch19-random-variables/sec-random-variable-examples/":"quizzes/mathematics-for-cs-ch19-random-variables--sec-random-variable-examples.json","/book/mathematics-for-cs/ch19-random-variables/sec-really-great-expectations/":"quizzes/mathematics-for-cs-ch19-random-variables--sec-really-great-expectations.json","/book/mathematics-for-cs/ch20-deviation/index/":"quizzes/mathematics-for-cs-ch20-deviation--index.json","/book/mathematics-for-cs/ch20-deviation/sec-chebyshevs-theorem/":"quizzes/mathematics-for-cs-ch20-deviation--sec-chebyshevs-theorem.json","/book/mathematics-for-cs/ch20-deviation/sec-estimation-by-random-sampling/":"quizzes/mathematics-for-cs-ch20-deviation--sec-estimation-by-random-sampling.json","/book/mathematics-for-cs/ch20-deviation/sec-markovs-theorem/":"quizzes/mathematics-for-cs-ch20-deviation--sec-markovs-theorem.json","/book/mathematics-for-cs/ch20-deviation/sec-properties-of-variance/":"quizzes/mathematics-for-cs-ch20-deviation--sec-properties-of-variance.json","/book/mathematics-for-cs/ch20-deviation/sec-sums-of-random-variables/":"quizzes/mathematics-for-cs-ch20-deviation--sec-sums-of-random-variables.json","/book/mathematics-for-cs/ch21-random-walks/index/":"quizzes/mathematics-for-cs-ch21-random-walks--index.json","/book/mathematics-for-cs/ch21-random-walks/sec-gamblers-ruin/":"quizzes/mathematics-for-cs-ch21-random-walks--sec-gamblers-ruin.json","/book/mathematics-for-cs/ch21-random-walks/sec-random-walks-on-graphs/":"quizzes/mathematics-for-cs-ch21-random-walks--sec-random-walks-on-graphs.json","/book/mathematics-for-cs/ch22-recurrences/index/":"quizzes/mathematics-for-cs-ch22-recurrences--index.json","/book/mathematics-for-cs/ch22-recurrences/sec-a-feel-for-recurrences/":"quizzes/mathematics-for-cs-ch22-recurrences--sec-a-feel-for-recurrences.json","/book/mathematics-for-cs/ch22-recurrences/sec-divide-and-conquer-recurrences/":"quizzes/mathematics-for-cs-ch22-recurrences--sec-divide-and-conquer-recurrences.json","/book/mathematics-for-cs/ch22-recurrences/sec-linear-recurrences/":"quizzes/mathematics-for-cs-ch22-recurrences--sec-linear-recurrences.json","/book/mathematics-for-cs/ch22-recurrences/sec-merge-sort/":"quizzes/mathematics-for-cs-ch22-recurrences--sec-merge-sort.json","/book/mathematics-for-cs/ch22-recurrences/sec-the-towers-of-hanoi/":"quizzes/mathematics-for-cs-ch22-recurrences--sec-the-towers-of-hanoi.json","/book/missing-semester/agentic-coding/index/":"quizzes/missing-semester-agentic-coding--index.json","/book/missing-semester/beyond-code/index/":"quizzes/missing-semester-beyond-code--index.json","/book/missing-semester/code-quality/index/":"quizzes/missing-semester-code-quality--index.json","/book/missing-semester/command-line-environment/index/":"quizzes/missing-semester-command-line-environment--index.json","/book/missing-semester/course-shell/index/":"quizzes/missing-semester-course-shell--index.json","/book/missing-semester/data-wrangling/index/":"quizzes/missing-semester-data-wrangling--index.json","/book/missing-semester/debugging-profiling/index/":"quizzes/missing-semester-debugging-profiling--index.json","/book/missing-semester/development-environment/index/":"quizzes/missing-semester-development-environment--index.json","/book/missing-semester/potpourri/index/":"quizzes/missing-semester-potpourri--index.json","/book/missing-semester/qa/index/":"quizzes/missing-semester-qa--index.json","/book/missing-semester/security/index/":"quizzes/missing-semester-security--index.json","/book/missing-semester/shipping-code/index/":"quizzes/missing-semester-shipping-code--index.json","/book/missing-semester/version-control/index/":"quizzes/missing-semester-version-control--index.json","/book/mit-6100l/course/calendar/":"quizzes/mit-6100l-course--calendar.json","/book/mit-6100l/course/index/":"quizzes/mit-6100l-course--index.json","/book/mit-6100l/course/readings/":"quizzes/mit-6100l-course--readings.json","/book/mit-6100l/instructor-insights/index/":"quizzes/mit-6100l-instructor-insights--index.json","/book/mit-6100l/lecture-01/exercises/":"quizzes/mit-6100l-lecture-01--exercises.json","/book/mit-6100l/lecture-01/index/":"quizzes/mit-6100l-lecture-01--index.json","/book/mit-6100l/lecture-01/notes/":"quizzes/mit-6100l-lecture-01--notes.json","/book/mit-6100l/lecture-01/transcript/":"quizzes/mit-6100l-lecture-01--transcript.json","/book/mit-6100l/lecture-02/exercises/":"quizzes/mit-6100l-lecture-02--exercises.json","/book/mit-6100l/lecture-02/index/":"quizzes/mit-6100l-lecture-02--index.json","/book/mit-6100l/lecture-02/notes/":"quizzes/mit-6100l-lecture-02--notes.json","/book/mit-6100l/lecture-02/transcript/":"quizzes/mit-6100l-lecture-02--transcript.json","/book/mit-6100l/lecture-03/exercises/":"quizzes/mit-6100l-lecture-03--exercises.json","/book/mit-6100l/lecture-03/index/":"quizzes/mit-6100l-lecture-03--index.json","/book/mit-6100l/lecture-03/notes/":"quizzes/mit-6100l-lecture-03--notes.json","/book/mit-6100l/lecture-03/transcript/":"quizzes/mit-6100l-lecture-03--transcript.json","/book/mit-6100l/lecture-04/exercises/":"quizzes/mit-6100l-lecture-04--exercises.json","/book/mit-6100l/lecture-04/index/":"quizzes/mit-6100l-lecture-04--index.json","/book/mit-6100l/lecture-04/notes/":"quizzes/mit-6100l-lecture-04--notes.json","/book/mit-6100l/lecture-04/transcript/":"quizzes/mit-6100l-lecture-04--transcript.json","/book/mit-6100l/lecture-05/exercises/":"quizzes/mit-6100l-lecture-05--exercises.json","/book/mit-6100l/lecture-05/index/":"quizzes/mit-6100l-lecture-05--index.json","/book/mit-6100l/lecture-05/notes/":"quizzes/mit-6100l-lecture-05--notes.json","/book/mit-6100l/lecture-05/transcript/":"quizzes/mit-6100l-lecture-05--transcript.json","/book/mit-6100l/lecture-06/exercises/":"quizzes/mit-6100l-lecture-06--exercises.json","/book/mit-6100l/lecture-06/index/":"quizzes/mit-6100l-lecture-06--index.json","/book/mit-6100l/lecture-06/notes/":"quizzes/mit-6100l-lecture-06--notes.json","/book/mit-6100l/lecture-06/transcript/":"quizzes/mit-6100l-lecture-06--transcript.json","/book/mit-6100l/lecture-07/exercises/":"quizzes/mit-6100l-lecture-07--exercises.json","/book/mit-6100l/lecture-07/index/":"quizzes/mit-6100l-lecture-07--index.json","/book/mit-6100l/lecture-07/notes/":"quizzes/mit-6100l-lecture-07--notes.json","/book/mit-6100l/lecture-07/transcript/":"quizzes/mit-6100l-lecture-07--transcript.json","/book/mit-6100l/lecture-08/exercises/":"quizzes/mit-6100l-lecture-08--exercises.json","/book/mit-6100l/lecture-08/index/":"quizzes/mit-6100l-lecture-08--index.json","/book/mit-6100l/lecture-08/notes/":"quizzes/mit-6100l-lecture-08--notes.json","/book/mit-6100l/lecture-08/transcript/":"quizzes/mit-6100l-lecture-08--transcript.json","/book/mit-6100l/lecture-09/exercises/":"quizzes/mit-6100l-lecture-09--exercises.json","/book/mit-6100l/lecture-09/index/":"quizzes/mit-6100l-lecture-09--index.json","/book/mit-6100l/lecture-09/notes/":"quizzes/mit-6100l-lecture-09--notes.json","/book/mit-6100l/lecture-09/transcript/":"quizzes/mit-6100l-lecture-09--transcript.json","/book/mit-6100l/lecture-10/exercises/":"quizzes/mit-6100l-lecture-10--exercises.json","/book/mit-6100l/lecture-10/index/":"quizzes/mit-6100l-lecture-10--index.json","/book/mit-6100l/lecture-10/notes/":"quizzes/mit-6100l-lecture-10--notes.json","/book/mit-6100l/lecture-10/transcript/":"quizzes/mit-6100l-lecture-10--transcript.json","/book/mit-6100l/lecture-11/exercises/":"quizzes/mit-6100l-lecture-11--exercises.json","/book/mit-6100l/lecture-11/index/":"quizzes/mit-6100l-lecture-11--index.json","/book/mit-6100l/lecture-11/notes/":"quizzes/mit-6100l-lecture-11--notes.json","/book/mit-6100l/lecture-11/transcript/":"quizzes/mit-6100l-lecture-11--transcript.json","/book/mit-6100l/lecture-12/exercises/":"quizzes/mit-6100l-lecture-12--exercises.json","/book/mit-6100l/lecture-12/index/":"quizzes/mit-6100l-lecture-12--index.json","/book/mit-6100l/lecture-12/notes/":"quizzes/mit-6100l-lecture-12--notes.json","/book/mit-6100l/lecture-12/transcript/":"quizzes/mit-6100l-lecture-12--transcript.json","/book/mit-6100l/lecture-13/exercises/":"quizzes/mit-6100l-lecture-13--exercises.json","/book/mit-6100l/lecture-13/index/":"quizzes/mit-6100l-lecture-13--index.json","/book/mit-6100l/lecture-13/notes/":"quizzes/mit-6100l-lecture-13--notes.json","/book/mit-6100l/lecture-13/transcript/":"quizzes/mit-6100l-lecture-13--transcript.json","/book/mit-6100l/lecture-14/exercises/":"quizzes/mit-6100l-lecture-14--exercises.json","/book/mit-6100l/lecture-14/index/":"quizzes/mit-6100l-lecture-14--index.json","/book/mit-6100l/lecture-14/notes/":"quizzes/mit-6100l-lecture-14--notes.json","/book/mit-6100l/lecture-14/transcript/":"quizzes/mit-6100l-lecture-14--transcript.json","/book/mit-6100l/lecture-15/exercises/":"quizzes/mit-6100l-lecture-15--exercises.json","/book/mit-6100l/lecture-15/index/":"quizzes/mit-6100l-lecture-15--index.json","/book/mit-6100l/lecture-15/notes/":"quizzes/mit-6100l-lecture-15--notes.json","/book/mit-6100l/lecture-15/transcript/":"quizzes/mit-6100l-lecture-15--transcript.json","/book/mit-6100l/lecture-16/exercises/":"quizzes/mit-6100l-lecture-16--exercises.json","/book/mit-6100l/lecture-16/index/":"quizzes/mit-6100l-lecture-16--index.json","/book/mit-6100l/lecture-16/notes/":"quizzes/mit-6100l-lecture-16--notes.json","/book/mit-6100l/lecture-16/transcript/":"quizzes/mit-6100l-lecture-16--transcript.json","/book/mit-6100l/lecture-17/exercises/":"quizzes/mit-6100l-lecture-17--exercises.json","/book/mit-6100l/lecture-17/index/":"quizzes/mit-6100l-lecture-17--index.json","/book/mit-6100l/lecture-17/notes/":"quizzes/mit-6100l-lecture-17--notes.json","/book/mit-6100l/lecture-17/transcript/":"quizzes/mit-6100l-lecture-17--transcript.json","/book/mit-6100l/lecture-18/exercises/":"quizzes/mit-6100l-lecture-18--exercises.json","/book/mit-6100l/lecture-18/index/":"quizzes/mit-6100l-lecture-18--index.json","/book/mit-6100l/lecture-18/notes/":"quizzes/mit-6100l-lecture-18--notes.json","/book/mit-6100l/lecture-18/transcript/":"quizzes/mit-6100l-lecture-18--transcript.json","/book/mit-6100l/lecture-19/exercises/":"quizzes/mit-6100l-lecture-19--exercises.json","/book/mit-6100l/lecture-19/index/":"quizzes/mit-6100l-lecture-19--index.json","/book/mit-6100l/lecture-19/notes/":"quizzes/mit-6100l-lecture-19--notes.json","/book/mit-6100l/lecture-19/transcript/":"quizzes/mit-6100l-lecture-19--transcript.json","/book/mit-6100l/lecture-20/exercises/":"quizzes/mit-6100l-lecture-20--exercises.json","/book/mit-6100l/lecture-20/index/":"quizzes/mit-6100l-lecture-20--index.json","/book/mit-6100l/lecture-20/notes/":"quizzes/mit-6100l-lecture-20--notes.json","/book/mit-6100l/lecture-20/transcript/":"quizzes/mit-6100l-lecture-20--transcript.json","/book/mit-6100l/lecture-21/index/":"quizzes/mit-6100l-lecture-21--index.json","/book/mit-6100l/lecture-21/notes/":"quizzes/mit-6100l-lecture-21--notes.json","/book/mit-6100l/lecture-21/transcript/":"quizzes/mit-6100l-lecture-21--transcript.json","/book/mit-6100l/lecture-22/exercises/":"quizzes/mit-6100l-lecture-22--exercises.json","/book/mit-6100l/lecture-22/index/":"quizzes/mit-6100l-lecture-22--index.json","/book/mit-6100l/lecture-22/notes/":"quizzes/mit-6100l-lecture-22--notes.json","/book/mit-6100l/lecture-22/transcript/":"quizzes/mit-6100l-lecture-22--transcript.json","/book/mit-6100l/lecture-23/exercises/":"quizzes/mit-6100l-lecture-23--exercises.json","/book/mit-6100l/lecture-23/index/":"quizzes/mit-6100l-lecture-23--index.json","/book/mit-6100l/lecture-23/notes/":"quizzes/mit-6100l-lecture-23--notes.json","/book/mit-6100l/lecture-23/transcript/":"quizzes/mit-6100l-lecture-23--transcript.json","/book/mit-6100l/lecture-24/index/":"quizzes/mit-6100l-lecture-24--index.json","/book/mit-6100l/lecture-24/notes/":"quizzes/mit-6100l-lecture-24--notes.json","/book/mit-6100l/lecture-24/transcript/":"quizzes/mit-6100l-lecture-24--transcript.json","/book/mit-6100l/lecture-25/index/":"quizzes/mit-6100l-lecture-25--index.json","/book/mit-6100l/lecture-25/notes/":"quizzes/mit-6100l-lecture-25--notes.json","/book/mit-6100l/lecture-25/transcript/":"quizzes/mit-6100l-lecture-25--transcript.json","/book/mit-6100l/lecture-26/index/":"quizzes/mit-6100l-lecture-26--index.json","/book/mit-6100l/lecture-26/notes/":"quizzes/mit-6100l-lecture-26--notes.json","/book/mit-6100l/lecture-26/transcript/":"quizzes/mit-6100l-lecture-26--transcript.json","/book/mit-6100l/problem-sets/index/":"quizzes/mit-6100l-problem-sets--index.json","/book/mit-6100l/problem-sets/ps1/":"quizzes/mit-6100l-problem-sets--ps1.json","/book/mit-6100l/problem-sets/ps2/":"quizzes/mit-6100l-problem-sets--ps2.json","/book/mit-6100l/problem-sets/ps3/":"quizzes/mit-6100l-problem-sets--ps3.json","/book/mit-6100l/problem-sets/ps4/":"quizzes/mit-6100l-problem-sets--ps4.json","/book/mit-6100l/problem-sets/ps5/":"quizzes/mit-6100l-problem-sets--ps5.json","/book/mit-6100l/recitations/index/":"quizzes/mit-6100l-recitations--index.json","/book/mit-6100l/recitations/rec10/":"quizzes/mit-6100l-recitations--rec10.json","/book/mit-6100l/recitations/rec2/":"quizzes/mit-6100l-recitations--rec2.json","/book/mit-6100l/recitations/rec3/":"quizzes/mit-6100l-recitations--rec3.json","/book/mit-6100l/recitations/rec4/":"quizzes/mit-6100l-recitations--rec4.json","/book/mit-6100l/recitations/rec5/":"quizzes/mit-6100l-recitations--rec5.json","/book/mit-6100l/recitations/rec6/":"quizzes/mit-6100l-recitations--rec6.json","/book/mit-6100l/recitations/rec7/":"quizzes/mit-6100l-recitations--rec7.json","/book/mit-6100l/recitations/rec8/":"quizzes/mit-6100l-recitations--rec8.json","/book/mit-6100l/recitations/rec9/":"quizzes/mit-6100l-recitations--rec9.json","/book/mooc/auxiliary/all-exercises/":"quizzes/mooc-auxiliary--all-exercises.json","/book/mooc/auxiliary/error_messages/":"quizzes/mooc-auxiliary--error_messages.json","/book/mooc/auxiliary/exam_intro/":"quizzes/mooc-auxiliary--exam_intro.json","/book/mooc/auxiliary/faq/":"quizzes/mooc-auxiliary--faq.json","/book/mooc/auxiliary/frontmatter-guide/":"quizzes/mooc-auxiliary--frontmatter-guide.json","/book/mooc/auxiliary/grading-and-exams/":"quizzes/mooc-auxiliary--grading-and-exams.json","/book/mooc/auxiliary/index/":"quizzes/mooc-auxiliary--index.json","/book/mooc/auxiliary/vocabulary/":"quizzes/mooc-auxiliary--vocabulary.json","/book/mooc/part-1/1-getting-started/":"quizzes/mooc-part-1--1-getting-started.json","/book/mooc/part-1/2-information-from-the-user/":"quizzes/mooc-part-1--2-information-from-the-user.json","/book/mooc/part-1/3-more-about-variables/":"quizzes/mooc-part-1--3-more-about-variables.json","/book/mooc/part-1/4-arithmetic-operations/":"quizzes/mooc-part-1--4-arithmetic-operations.json","/book/mooc/part-1/5-conditional-statements/":"quizzes/mooc-part-1--5-conditional-statements.json","/book/mooc/part-1/index/":"quizzes/mooc-part-1--index.json","/book/mooc/part-10/1-class-hierarchies/":"quizzes/mooc-part-10--1-class-hierarchies.json","/book/mooc/part-10/2-access-modifiers/":"quizzes/mooc-part-10--2-access-modifiers.json","/book/mooc/part-10/3-oo-programming-techniques/":"quizzes/mooc-part-10--3-oo-programming-techniques.json","/book/mooc/part-10/4-application-development/":"quizzes/mooc-part-10--4-application-development.json","/book/mooc/part-10/index/":"quizzes/mooc-part-10--index.json","/book/mooc/part-11/1-list-comprehensions/":"quizzes/mooc-part-11--1-list-comprehensions.json","/book/mooc/part-11/2-more-comprehensions/":"quizzes/mooc-part-11--2-more-comprehensions.json","/book/mooc/part-11/3-recursion/":"quizzes/mooc-part-11--3-recursion.json","/book/mooc/part-11/4-more-recursion-examples/":"quizzes/mooc-part-11--4-more-recursion-examples.json","/book/mooc/part-11/index/":"quizzes/mooc-part-11--index.json","/book/mooc/part-12/1-functions-as-arguments/":"quizzes/mooc-part-12--1-functions-as-arguments.json","/book/mooc/part-12/2-generators/":"quizzes/mooc-part-12--2-generators.json","/book/mooc/part-12/3-functional-programming/":"quizzes/mooc-part-12--3-functional-programming.json","/book/mooc/part-12/4-regular-expressions/":"quizzes/mooc-part-12--4-regular-expressions.json","/book/mooc/part-12/index/":"quizzes/mooc-part-12--index.json","/book/mooc/part-13/1-pygame/":"quizzes/mooc-part-13--1-pygame.json","/book/mooc/part-13/2-animation/":"quizzes/mooc-part-13--2-animation.json","/book/mooc/part-13/3-events/":"quizzes/mooc-part-13--3-events.json","/book/mooc/part-13/4-more-pygame-techniques/":"quizzes/mooc-part-13--4-more-pygame-techniques.json","/book/mooc/part-13/index/":"quizzes/mooc-part-13--index.json","/book/mooc/part-14/1-game-project/":"quizzes/mooc-part-14--1-game-project.json","/book/mooc/part-14/2-robot-and-boxes/":"quizzes/mooc-part-14--2-robot-and-boxes.json","/book/mooc/part-14/3-finishing-the-game/":"quizzes/mooc-part-14--3-finishing-the-game.json","/book/mooc/part-14/4-your-own-game/":"quizzes/mooc-part-14--4-your-own-game.json","/book/mooc/part-14/index/":"quizzes/mooc-part-14--index.json","/book/mooc/part-2/1-programming_terminology/":"quizzes/mooc-part-2--1-programming_terminology.json","/book/mooc/part-2/2-else-elif/":"quizzes/mooc-part-2--2-else-elif.json","/book/mooc/part-2/3-combining-conditions/":"quizzes/mooc-part-2--3-combining-conditions.json","/book/mooc/part-2/4-simple-loops/":"quizzes/mooc-part-2--4-simple-loops.json","/book/mooc/part-2/index/":"quizzes/mooc-part-2--index.json","/book/mooc/part-3/1-loops-with-conditions/":"quizzes/mooc-part-3--1-loops-with-conditions.json","/book/mooc/part-3/2-working-with-strings/":"quizzes/mooc-part-3--2-working-with-strings.json","/book/mooc/part-3/3-more-loops/":"quizzes/mooc-part-3--3-more-loops.json","/book/mooc/part-3/4-defining-functions/":"quizzes/mooc-part-3--4-defining-functions.json","/book/mooc/part-3/index/":"quizzes/mooc-part-3--index.json","/book/mooc/part-4/1-vscode/":"quizzes/mooc-part-4--1-vscode.json","/book/mooc/part-4/2-more-functions/":"quizzes/mooc-part-4--2-more-functions.json","/book/mooc/part-4/3-lists/":"quizzes/mooc-part-4--3-lists.json","/book/mooc/part-4/4-definite-iteration/":"quizzes/mooc-part-4--4-definite-iteration.json","/book/mooc/part-4/5-print-statement-formatting/":"quizzes/mooc-part-4--5-print-statement-formatting.json","/book/mooc/part-4/6-strings-and-lists/":"quizzes/mooc-part-4--6-strings-and-lists.json","/book/mooc/part-4/index/":"quizzes/mooc-part-4--index.json","/book/mooc/part-5/1-more-lists/":"quizzes/mooc-part-5--1-more-lists.json","/book/mooc/part-5/2-references/":"quizzes/mooc-part-5--2-references.json","/book/mooc/part-5/3-dictionary/":"quizzes/mooc-part-5--3-dictionary.json","/book/mooc/part-5/4-tuple/":"quizzes/mooc-part-5--4-tuple.json","/book/mooc/part-5/index/":"quizzes/mooc-part-5--index.json","/book/mooc/part-6/1-reading-files/":"quizzes/mooc-part-6--1-reading-files.json","/book/mooc/part-6/2-writing-files/":"quizzes/mooc-part-6--2-writing-files.json","/book/mooc/part-6/3-errors/":"quizzes/mooc-part-6--3-errors.json","/book/mooc/part-6/4-scope-of-variables/":"quizzes/mooc-part-6--4-scope-of-variables.json","/book/mooc/part-6/index/":"quizzes/mooc-part-6--index.json","/book/mooc/part-7/1-modules/":"quizzes/mooc-part-7--1-modules.json","/book/mooc/part-7/2-randomness/":"quizzes/mooc-part-7--2-randomness.json","/book/mooc/part-7/3-times-and-dates/":"quizzes/mooc-part-7--3-times-and-dates.json","/book/mooc/part-7/4-data-processing/":"quizzes/mooc-part-7--4-data-processing.json","/book/mooc/part-7/5-creating-modules/":"quizzes/mooc-part-7--5-creating-modules.json","/book/mooc/part-7/6-more-features/":"quizzes/mooc-part-7--6-more-features.json","/book/mooc/part-7/index/":"quizzes/mooc-part-7--index.json","/book/mooc/part-8/1-objects-and-methods/":"quizzes/mooc-part-8--1-objects-and-methods.json","/book/mooc/part-8/2-classes-and-objects/":"quizzes/mooc-part-8--2-classes-and-objects.json","/book/mooc/part-8/3-defining-classes/":"quizzes/mooc-part-8--3-defining-classes.json","/book/mooc/part-8/4-defining-methods/":"quizzes/mooc-part-8--4-defining-methods.json","/book/mooc/part-8/5-more-examples-of-classes/":"quizzes/mooc-part-8--5-more-examples-of-classes.json","/book/mooc/part-8/index/":"quizzes/mooc-part-8--index.json","/book/mooc/part-9/1-objects-and-references/":"quizzes/mooc-part-9--1-objects-and-references.json","/book/mooc/part-9/2-objects-as-attributes/":"quizzes/mooc-part-9--2-objects-as-attributes.json","/book/mooc/part-9/3-encapsulation/":"quizzes/mooc-part-9--3-encapsulation.json","/book/mooc/part-9/4-scope-of-methods/":"quizzes/mooc-part-9--4-scope-of-methods.json","/book/mooc/part-9/5-class-attributes/":"quizzes/mooc-part-9--5-class-attributes.json","/book/mooc/part-9/6-more-examples-with-classes/":"quizzes/mooc-part-9--6-more-examples-with-classes.json","/book/mooc/auxiliary/support-and-assistance/":"quizzes/mooc-auxiliary--support-and-assistance.json","/book/mooc/auxiliary/exam/":"quizzes/mooc-auxiliary--exam.json","/book/mooc/auxiliary/exam_adv/":"quizzes/mooc-auxiliary--exam_adv.json","/book/mooc/part-9/index/":"quizzes/mooc-part-9--index.json","/book/nand2tetris-1/project01/index/":"quizzes/nand2tetris-1-project01--index.json","/book/nand2tetris-1/project02/index/":"quizzes/nand2tetris-1-project02--index.json","/book/nand2tetris-1/project03/index/":"quizzes/nand2tetris-1-project03--index.json","/book/nand2tetris-1/project04/index/":"quizzes/nand2tetris-1-project04--index.json","/book/nand2tetris-1/project05/index/":"quizzes/nand2tetris-1-project05--index.json","/book/nand2tetris-1/project06/index/":"quizzes/nand2tetris-1-project06--index.json","/book/nand2tetris-2/project07/index/":"quizzes/nand2tetris-2-project07--index.json","/book/nand2tetris-2/project08/index/":"quizzes/nand2tetris-2-project08--index.json","/book/nand2tetris-2/project09/index/":"quizzes/nand2tetris-2-project09--index.json","/book/nand2tetris-2/project10/index/":"quizzes/nand2tetris-2-project10--index.json","/book/nand2tetris-2/project11/index/":"quizzes/nand2tetris-2-project11--index.json","/book/nand2tetris-2/project12/index/":"quizzes/nand2tetris-2-project12--index.json","/book/network-security/authentication/index/":"quizzes/network-security-authentication--index.json","/book/network-security/crypto/index/":"quizzes/network-security-crypto--index.json","/book/network-security/firewall/index/":"quizzes/network-security-firewall--index.json","/book/network-security/foreword/index/":"quizzes/network-security-foreword--index.json","/book/network-security/infra/index/":"quizzes/network-security-infra--index.json","/book/network-security/key-distro/index/":"quizzes/network-security-key-distro--index.json","/book/network-security/preface/index/":"quizzes/network-security-preface--index.json","/book/network-security/principles/index/":"quizzes/network-security-principles--index.json","/book/network-security/systems/index/":"quizzes/network-security-systems--index.json","/book/network-security/tls/index/":"quizzes/network-security-tls--index.json","/book/networks-systems-approach/ch01/index/":"quizzes/networks-systems-approach-ch01--index.json","/book/networks-systems-approach/ch02/index/":"quizzes/networks-systems-approach-ch02--index.json","/book/networks-systems-approach/ch03/index/":"quizzes/networks-systems-approach-ch03--index.json","/book/networks-systems-approach/ch04/index/":"quizzes/networks-systems-approach-ch04--index.json","/book/networks-systems-approach/ch05/index/":"quizzes/networks-systems-approach-ch05--index.json","/book/networks-systems-approach/ch06/index/":"quizzes/networks-systems-approach-ch06--index.json","/book/networks-systems-approach/ch07/index/":"quizzes/networks-systems-approach-ch07--index.json","/book/networks-systems-approach/ch08/index/":"quizzes/networks-systems-approach-ch08--index.json","/book/networks-systems-approach/ch09/index/":"quizzes/networks-systems-approach-ch09--index.json","/book/networks-systems-approach/foreword-1e/index/":"quizzes/networks-systems-approach-foreword-1e--index.json","/book/networks-systems-approach/foreword/index/":"quizzes/networks-systems-approach-foreword--index.json","/book/networks-systems-approach/preface/index/":"quizzes/networks-systems-approach-preface--index.json","/book/ocaml-cs3110/basics/index/":"quizzes/ocaml-cs3110-basics--index.json","/book/ocaml-cs3110/conc/index/":"quizzes/ocaml-cs3110-conc--index.json","/book/ocaml-cs3110/correctness/index/":"quizzes/ocaml-cs3110-correctness--index.json","/book/ocaml-cs3110/data/index/":"quizzes/ocaml-cs3110-data--index.json","/book/ocaml-cs3110/ds/index/":"quizzes/ocaml-cs3110-ds--index.json","/book/ocaml-cs3110/hop/index/":"quizzes/ocaml-cs3110-hop--index.json","/book/ocaml-cs3110/interp/index/":"quizzes/ocaml-cs3110-interp--index.json","/book/ocaml-cs3110/intro/index/":"quizzes/ocaml-cs3110-intro--index.json","/book/ocaml-cs3110/modules/index/":"quizzes/ocaml-cs3110-modules--index.json","/book/ocaml-cs3110/mut/index/":"quizzes/ocaml-cs3110-mut--index.json","/book/ocaml-cs3110/preface/index/":"quizzes/ocaml-cs3110-preface--index.json","/book/ocaml-manual/ch01/index/":"quizzes/ocaml-manual-ch01--index.json","/book/ocaml-manual/ch02/index/":"quizzes/ocaml-manual-ch02--index.json","/book/ocaml-manual/ch03/index/":"quizzes/ocaml-manual-ch03--index.json","/book/ocaml-manual/ch04/index/":"quizzes/ocaml-manual-ch04--index.json","/book/ocaml-manual/ch05/index/":"quizzes/ocaml-manual-ch05--index.json","/book/ocaml-manual/ch06/index/":"quizzes/ocaml-manual-ch06--index.json","/book/ocaml-manual/ch07/index/":"quizzes/ocaml-manual-ch07--index.json","/book/ocaml-manual/ch08/index/":"quizzes/ocaml-manual-ch08--index.json","/book/ocaml-manual/ch09/index/":"quizzes/ocaml-manual-ch09--index.json","/book/ocaml-manual/ch10/index/":"quizzes/ocaml-manual-ch10--index.json","/book/ocaml-manual/ch11/index/":"quizzes/ocaml-manual-ch11--index.json","/book/ocaml-manual/ch12/index/":"quizzes/ocaml-manual-ch12--index.json","/book/ocaml-manual/ch13/index/":"quizzes/ocaml-manual-ch13--index.json","/book/ocaml-manual/ch14/index/":"quizzes/ocaml-manual-ch14--index.json","/book/ocaml-manual/ch15/index/":"quizzes/ocaml-manual-ch15--index.json","/book/ocaml-manual/ch16/index/":"quizzes/ocaml-manual-ch16--index.json","/book/ocaml-manual/ch17/index/":"quizzes/ocaml-manual-ch17--index.json","/book/ocaml-manual/ch18/index/":"quizzes/ocaml-manual-ch18--index.json","/book/ocaml-manual/ch19/index/":"quizzes/ocaml-manual-ch19--index.json","/book/ocaml-manual/ch20/index/":"quizzes/ocaml-manual-ch20--index.json","/book/ocaml-manual/ch21/index/":"quizzes/ocaml-manual-ch21--index.json","/book/ocaml-manual/ch22/index/":"quizzes/ocaml-manual-ch22--index.json","/book/ocaml-manual/ch23/index/":"quizzes/ocaml-manual-ch23--index.json","/book/ocaml-manual/ch24/index/":"quizzes/ocaml-manual-ch24--index.json","/book/ocaml-manual/ch25/index/":"quizzes/ocaml-manual-ch25--index.json","/book/ocaml-manual/ch26/index/":"quizzes/ocaml-manual-ch26--index.json","/book/ocaml-manual/ch27/index/":"quizzes/ocaml-manual-ch27--index.json","/book/ocaml-manual/ch28/index/":"quizzes/ocaml-manual-ch28--index.json","/book/ocaml-manual/ch29/index/":"quizzes/ocaml-manual-ch29--index.json","/book/ocaml-manual/ch30/index/":"quizzes/ocaml-manual-ch30--index.json","/book/ocaml-manual/ch31/index/":"quizzes/ocaml-manual-ch31--index.json","/book/ocaml-manual/ch32/index/":"quizzes/ocaml-manual-ch32--index.json","/book/ocaml-manual/ch33/index/":"quizzes/ocaml-manual-ch33--index.json","/book/ocaml-manual/ch34/index/":"quizzes/ocaml-manual-ch34--index.json","/book/ocaml-manual/ch35/index/":"quizzes/ocaml-manual-ch35--index.json","/book/ocaml-manual/ch36/index/":"quizzes/ocaml-manual-ch36--index.json","/book/ocaml-manual/ch37/index/":"quizzes/ocaml-manual-ch37--index.json","/book/ocaml-manual/foreword/index/":"quizzes/ocaml-manual-foreword--index.json","/book/open-data-structures/1_Introduction/index/":"quizzes/open-data-structures-1_Introduction--index.json","/book/open-data-structures/10_Heaps/index/":"quizzes/open-data-structures-10_Heaps--index.json","/book/open-data-structures/11_Sorting_Algorithms/index/":"quizzes/open-data-structures-11_Sorting_Algorithms--index.json","/book/open-data-structures/12_Graphs/index/":"quizzes/open-data-structures-12_Graphs--index.json","/book/open-data-structures/13_Data_Structures_Integers/index/":"quizzes/open-data-structures-13_Data_Structures_Integers--index.json","/book/open-data-structures/14_External_Memory_Searchin/index/":"quizzes/open-data-structures-14_External_Memory_Searchin--index.json","/book/open-data-structures/2_Array_Based_Lists/index/":"quizzes/open-data-structures-2_Array_Based_Lists--index.json","/book/open-data-structures/3_Linked_Lists/index/":"quizzes/open-data-structures-3_Linked_Lists--index.json","/book/open-data-structures/4_Skiplists/index/":"quizzes/open-data-structures-4_Skiplists--index.json","/book/open-data-structures/5_Hash_Tables/index/":"quizzes/open-data-structures-5_Hash_Tables--index.json","/book/open-data-structures/6_Binary_Trees/index/":"quizzes/open-data-structures-6_Binary_Trees--index.json","/book/open-data-structures/7_Random_Binary_Search_Tree/index/":"quizzes/open-data-structures-7_Random_Binary_Search_Tree--index.json","/book/open-data-structures/8_Scapegoat_Trees/index/":"quizzes/open-data-structures-8_Scapegoat_Trees--index.json","/book/open-data-structures/9_Red_Black_Trees/index/":"quizzes/open-data-structures-9_Red_Black_Trees--index.json","/book/open-workbook-cryptology/ch01/index/":"quizzes/open-workbook-cryptology-ch01--index.json","/book/open-workbook-cryptology/ch02/index/":"quizzes/open-workbook-cryptology-ch02--index.json","/book/open-workbook-cryptology/ch03/index/":"quizzes/open-workbook-cryptology-ch03--index.json","/book/open-workbook-cryptology/preface/index/":"quizzes/open-workbook-cryptology-preface--index.json","/book/open-workbook-cryptology/release-notes/index/":"quizzes/open-workbook-cryptology-release-notes--index.json","/book/ostep/cpu-api/index/":"quizzes/ostep-cpu-api--index.json","/book/ostep/cpu-dialogue/index/":"quizzes/ostep-cpu-dialogue--index.json","/book/ostep/cpu-intro/index/":"quizzes/ostep-cpu-intro--index.json","/book/ostep/cpu-mechanisms/index/":"quizzes/ostep-cpu-mechanisms--index.json","/book/ostep/cpu-sched-lottery/index/":"quizzes/ostep-cpu-sched-lottery--index.json","/book/ostep/cpu-sched-mlfq/index/":"quizzes/ostep-cpu-sched-mlfq--index.json","/book/ostep/cpu-sched-multi/index/":"quizzes/ostep-cpu-sched-multi--index.json","/book/ostep/cpu-sched/index/":"quizzes/ostep-cpu-sched--index.json","/book/ostep/dedication/index/":"quizzes/ostep-dedication--index.json","/book/ostep/dialogue-concurrency/index/":"quizzes/ostep-dialogue-concurrency--index.json","/book/ostep/dialogue-distribution/index/":"quizzes/ostep-dialogue-distribution--index.json","/book/ostep/dialogue-labs/index/":"quizzes/ostep-dialogue-labs--index.json","/book/ostep/dialogue-monitors/index/":"quizzes/ostep-dialogue-monitors--index.json","/book/ostep/dialogue-persistence/index/":"quizzes/ostep-dialogue-persistence--index.json","/book/ostep/dialogue-security/index/":"quizzes/ostep-dialogue-security--index.json","/book/ostep/dialogue-threeeasy/index/":"quizzes/ostep-dialogue-threeeasy--index.json","/book/ostep/dialogue-virtualization/index/":"quizzes/ostep-dialogue-virtualization--index.json","/book/ostep/dialogue-vm/index/":"quizzes/ostep-dialogue-vm--index.json","/book/ostep/dialogue-vmm/index/":"quizzes/ostep-dialogue-vmm--index.json","/book/ostep/dist-afs/index/":"quizzes/ostep-dist-afs--index.json","/book/ostep/dist-dialogue/index/":"quizzes/ostep-dist-dialogue--index.json","/book/ostep/dist-intro/index/":"quizzes/ostep-dist-intro--index.json","/book/ostep/dist-nfs/index/":"quizzes/ostep-dist-nfs--index.json","/book/ostep/file-devices/index/":"quizzes/ostep-file-devices--index.json","/book/ostep/file-dialogue/index/":"quizzes/ostep-file-dialogue--index.json","/book/ostep/file-disks/index/":"quizzes/ostep-file-disks--index.json","/book/ostep/file-ffs/index/":"quizzes/ostep-file-ffs--index.json","/book/ostep/file-implementation/index/":"quizzes/ostep-file-implementation--index.json","/book/ostep/file-integrity/index/":"quizzes/ostep-file-integrity--index.json","/book/ostep/file-intro/index/":"quizzes/ostep-file-intro--index.json","/book/ostep/file-journaling/index/":"quizzes/ostep-file-journaling--index.json","/book/ostep/file-lfs/index/":"quizzes/ostep-file-lfs--index.json","/book/ostep/file-raid/index/":"quizzes/ostep-file-raid--index.json","/book/ostep/file-ssd/index/":"quizzes/ostep-file-ssd--index.json","/book/ostep/intro/index/":"quizzes/ostep-intro--index.json","/book/ostep/lab-projects-systems/index/":"quizzes/ostep-lab-projects-systems--index.json","/book/ostep/lab-projects-xv6/index/":"quizzes/ostep-lab-projects-xv6--index.json","/book/ostep/lab-tutorial/index/":"quizzes/ostep-lab-tutorial--index.json","/book/ostep/preface/index/":"quizzes/ostep-preface--index.json","/book/ostep/security-access/index/":"quizzes/ostep-security-access--index.json","/book/ostep/security-authentication/index/":"quizzes/ostep-security-authentication--index.json","/book/ostep/security-crypto/index/":"quizzes/ostep-security-crypto--index.json","/book/ostep/security-distributed/index/":"quizzes/ostep-security-distributed--index.json","/book/ostep/security-intro/index/":"quizzes/ostep-security-intro--index.json","/book/ostep/threads-api/index/":"quizzes/ostep-threads-api--index.json","/book/ostep/threads-bugs/index/":"quizzes/ostep-threads-bugs--index.json","/book/ostep/threads-cv/index/":"quizzes/ostep-threads-cv--index.json","/book/ostep/threads-dialogue/index/":"quizzes/ostep-threads-dialogue--index.json","/book/ostep/threads-events/index/":"quizzes/ostep-threads-events--index.json","/book/ostep/threads-intro/index/":"quizzes/ostep-threads-intro--index.json","/book/ostep/threads-locks-usage/index/":"quizzes/ostep-threads-locks-usage--index.json","/book/ostep/threads-locks/index/":"quizzes/ostep-threads-locks--index.json","/book/ostep/threads-monitors/index/":"quizzes/ostep-threads-monitors--index.json","/book/ostep/threads-sema/index/":"quizzes/ostep-threads-sema--index.json","/book/ostep/vm-api/index/":"quizzes/ostep-vm-api--index.json","/book/ostep/vm-beyondphys-policy/index/":"quizzes/ostep-vm-beyondphys-policy--index.json","/book/ostep/vm-beyondphys/index/":"quizzes/ostep-vm-beyondphys--index.json","/book/ostep/vm-complete/index/":"quizzes/ostep-vm-complete--index.json","/book/ostep/vm-dialogue/index/":"quizzes/ostep-vm-dialogue--index.json","/book/ostep/vm-freespace/index/":"quizzes/ostep-vm-freespace--index.json","/book/ostep/vm-intro/index/":"quizzes/ostep-vm-intro--index.json","/book/ostep/vm-mechanism/index/":"quizzes/ostep-vm-mechanism--index.json","/book/ostep/vm-paging/index/":"quizzes/ostep-vm-paging--index.json","/book/ostep/vm-segmentation/index/":"quizzes/ostep-vm-segmentation--index.json","/book/ostep/vm-smalltables/index/":"quizzes/ostep-vm-smalltables--index.json","/book/ostep/vm-tlbs/index/":"quizzes/ostep-vm-tlbs--index.json","/book/ostep/vmm-intro/index/":"quizzes/ostep-vmm-intro--index.json","/book/patterns-dev/react/client-side-rendering/":"quizzes/patterns-dev-react--client-side-rendering.json","/book/patterns-dev/react/compound-pattern/":"quizzes/patterns-dev-react--compound-pattern.json","/book/patterns-dev/react/hoc-pattern/":"quizzes/patterns-dev-react--hoc-pattern.json","/book/patterns-dev/react/hooks-pattern/":"quizzes/patterns-dev-react--hooks-pattern.json","/book/patterns-dev/react/incremental-static-rendering/":"quizzes/patterns-dev-react--incremental-static-rendering.json","/book/patterns-dev/react/index/":"quizzes/patterns-dev-react--index.json","/book/patterns-dev/react/nextjs-vitals/":"quizzes/patterns-dev-react--nextjs-vitals.json","/book/patterns-dev/react/nextjs/":"quizzes/patterns-dev-react--nextjs.json","/book/patterns-dev/react/presentational-container-pattern/":"quizzes/patterns-dev-react--presentational-container-pattern.json","/book/patterns-dev/react/progressive-hydration/":"quizzes/patterns-dev-react--progressive-hydration.json","/book/patterns-dev/react/react-2026/":"quizzes/patterns-dev-react--react-2026.json","/book/patterns-dev/react/react-server-components/":"quizzes/patterns-dev-react--react-server-components.json","/book/patterns-dev/react/render-props-pattern/":"quizzes/patterns-dev-react--render-props-pattern.json","/book/patterns-dev/react/server-side-rendering/":"quizzes/patterns-dev-react--server-side-rendering.json","/book/patterns-dev/react/static-rendering/":"quizzes/patterns-dev-react--static-rendering.json","/book/patterns-dev/react/streaming-ssr/":"quizzes/patterns-dev-react--streaming-ssr.json","/book/patterns-dev/vanilla/bundle-splitting/":"quizzes/patterns-dev-vanilla--bundle-splitting.json","/book/patterns-dev/vanilla/compression/":"quizzes/patterns-dev-vanilla--compression.json","/book/patterns-dev/vanilla/dynamic-import/":"quizzes/patterns-dev-vanilla--dynamic-import.json","/book/patterns-dev/vanilla/factory-pattern/":"quizzes/patterns-dev-vanilla--factory-pattern.json","/book/patterns-dev/vanilla/flyweight-pattern/":"quizzes/patterns-dev-vanilla--flyweight-pattern.json","/book/patterns-dev/vanilla/import-on-interaction/":"quizzes/patterns-dev-vanilla--import-on-interaction.json","/book/patterns-dev/vanilla/import-on-visibility/":"quizzes/patterns-dev-vanilla--import-on-visibility.json","/book/patterns-dev/vanilla/index/":"quizzes/patterns-dev-vanilla--index.json","/book/patterns-dev/vanilla/loading-sequence/":"quizzes/patterns-dev-vanilla--loading-sequence.json","/book/patterns-dev/vanilla/mediator-pattern/":"quizzes/patterns-dev-vanilla--mediator-pattern.json","/book/patterns-dev/vanilla/mixin-pattern/":"quizzes/patterns-dev-vanilla--mixin-pattern.json","/book/patterns-dev/vanilla/module-pattern/":"quizzes/patterns-dev-vanilla--module-pattern.json","/book/patterns-dev/vanilla/observer-pattern/":"quizzes/patterns-dev-vanilla--observer-pattern.json","/book/patterns-dev/vanilla/prefetch/":"quizzes/patterns-dev-vanilla--prefetch.json","/book/patterns-dev/vanilla/preload/":"quizzes/patterns-dev-vanilla--preload.json","/book/patterns-dev/vanilla/prototype-pattern/":"quizzes/patterns-dev-vanilla--prototype-pattern.json","/book/patterns-dev/vanilla/proxy-pattern/":"quizzes/patterns-dev-vanilla--proxy-pattern.json","/book/patterns-dev/vanilla/prpl/":"quizzes/patterns-dev-vanilla--prpl.json","/book/patterns-dev/vanilla/route-based/":"quizzes/patterns-dev-vanilla--route-based.json","/book/patterns-dev/vanilla/singleton-pattern/":"quizzes/patterns-dev-vanilla--singleton-pattern.json","/book/patterns-dev/vanilla/static-import/":"quizzes/patterns-dev-vanilla--static-import.json","/book/patterns-dev/vanilla/third-party/":"quizzes/patterns-dev-vanilla--third-party.json","/book/patterns-dev/vanilla/tree-shaking/":"quizzes/patterns-dev-vanilla--tree-shaking.json","/book/patterns-dev/vanilla/view-transitions/":"quizzes/patterns-dev-vanilla--view-transitions.json","/book/patterns-dev/vanilla/virtual-lists/":"quizzes/patterns-dev-vanilla--virtual-lists.json","/book/patterns-dev/vue/async-components/":"quizzes/patterns-dev-vue--async-components.json","/book/patterns-dev/vue/components/":"quizzes/patterns-dev-vue--components.json","/book/patterns-dev/vue/composables/":"quizzes/patterns-dev-vue--composables.json","/book/patterns-dev/vue/container-presentational/":"quizzes/patterns-dev-vue--container-presentational.json","/book/patterns-dev/vue/data-provider/":"quizzes/patterns-dev-vue--data-provider.json","/book/patterns-dev/vue/dynamic-components/":"quizzes/patterns-dev-vue--dynamic-components.json","/book/patterns-dev/vue/index/":"quizzes/patterns-dev-vue--index.json","/book/patterns-dev/vue/provide-inject/":"quizzes/patterns-dev-vue--provide-inject.json","/book/patterns-dev/vue/render-functions/":"quizzes/patterns-dev-vue--render-functions.json","/book/patterns-dev/vue/renderless-components/":"quizzes/patterns-dev-vue--renderless-components.json","/book/patterns-dev/vue/script-setup/":"quizzes/patterns-dev-vue--script-setup.json","/book/patterns-dev/vue/state-management/":"quizzes/patterns-dev-vue--state-management.json","/book/pgexercises/aggregates/index/":"quizzes/pgexercises-aggregates--index.json","/book/pgexercises/arrays/index/":"quizzes/pgexercises-arrays--index.json","/book/pgexercises/basic/index/":"quizzes/pgexercises-basic--index.json","/book/pgexercises/date/index/":"quizzes/pgexercises-date--index.json","/book/pgexercises/joins/index/":"quizzes/pgexercises-joins--index.json","/book/pgexercises/recursive/index/":"quizzes/pgexercises-recursive--index.json","/book/pgexercises/updates/index/":"quizzes/pgexercises-updates--index.json","/book/postgres-internals/pgsql01/index/":"quizzes/postgres-internals-pgsql01--index.json","/book/postgres-internals/pgsql02/index/":"quizzes/postgres-internals-pgsql02--index.json","/book/postgres-internals/pgsql03/index/":"quizzes/postgres-internals-pgsql03--index.json","/book/postgres-internals/pgsql04/index/":"quizzes/postgres-internals-pgsql04--index.json","/book/postgres-internals/pgsql05/index/":"quizzes/postgres-internals-pgsql05--index.json","/book/postgres-internals/pgsql06/index/":"quizzes/postgres-internals-pgsql06--index.json","/book/postgres-internals/pgsql07/index/":"quizzes/postgres-internals-pgsql07--index.json","/book/postgres-internals/pgsql08/index/":"quizzes/postgres-internals-pgsql08--index.json","/book/postgres-internals/pgsql09/index/":"quizzes/postgres-internals-pgsql09--index.json","/book/postgres-internals/pgsql10/index/":"quizzes/postgres-internals-pgsql10--index.json","/book/postgres-internals/pgsql11/index/":"quizzes/postgres-internals-pgsql11--index.json","/book/postgres-internals/pgsql12/index/":"quizzes/postgres-internals-pgsql12--index.json","/book/postgres-internals/pgsqlappendix/index/":"quizzes/postgres-internals-pgsqlappendix--index.json","/book/select-star-sql/beazley/index/":"quizzes/select-star-sql-beazley--index.json","/book/select-star-sql/frontmatter/index/":"quizzes/select-star-sql-frontmatter--index.json","/book/select-star-sql/hiatuses/index/":"quizzes/select-star-sql-hiatuses--index.json","/book/select-star-sql/innocence/index/":"quizzes/select-star-sql-innocence--index.json","/book/select-star-sql/longtail/index/":"quizzes/select-star-sql-longtail--index.json","/book/select-star-sql/questions/index/":"quizzes/select-star-sql-questions--index.json","/book/sicp/c0-frontmatter/index/":"quizzes/sicp-c0-frontmatter--index.json","/book/sicp/c0-frontmatter/shukr-taqdir/":"quizzes/sicp-c0-frontmatter--shukr-taqdir.json","/book/sicp/c0-frontmatter/tamhida-1st/":"quizzes/sicp-c0-frontmatter--tamhida-1st.json","/book/sicp/c0-frontmatter/tamhida-2nd/":"quizzes/sicp-c0-frontmatter--tamhida-2nd.json","/book/sicp/c0-frontmatter/taqdimah/":"quizzes/sicp-c0-frontmatter--taqdimah.json","/book/sicp/c1-building-abstractions-with-procedures/1-2/":"quizzes/sicp-c1-building-abstractions-with-procedures--1-2.json","/book/sicp/c1-building-abstractions-with-procedures/1-3/":"quizzes/sicp-c1-building-abstractions-with-procedures--1-3.json","/book/sicp/c1-building-abstractions-with-procedures/index/":"quizzes/sicp-c1-building-abstractions-with-procedures--index.json","/book/sicp/c2-building-abstractions-with-data/2-2/":"quizzes/sicp-c2-building-abstractions-with-data--2-2.json","/book/sicp/c2-building-abstractions-with-data/2-3/":"quizzes/sicp-c2-building-abstractions-with-data--2-3.json","/book/sicp/c2-building-abstractions-with-data/2-4/":"quizzes/sicp-c2-building-abstractions-with-data--2-4.json","/book/sicp/c2-building-abstractions-with-data/2-5/":"quizzes/sicp-c2-building-abstractions-with-data--2-5.json","/book/sicp/c2-building-abstractions-with-data/index/":"quizzes/sicp-c2-building-abstractions-with-data--index.json","/book/sicp/c3-modularity-objects-and-state/3-2/":"quizzes/sicp-c3-modularity-objects-and-state--3-2.json","/book/sicp/c3-modularity-objects-and-state/3-3/":"quizzes/sicp-c3-modularity-objects-and-state--3-3.json","/book/sicp/c3-modularity-objects-and-state/3-4/":"quizzes/sicp-c3-modularity-objects-and-state--3-4.json","/book/sicp/c3-modularity-objects-and-state/3-5/":"quizzes/sicp-c3-modularity-objects-and-state--3-5.json","/book/sicp/c3-modularity-objects-and-state/index/":"quizzes/sicp-c3-modularity-objects-and-state--index.json","/book/sicp/c4-metalinguistic-abstraction/4-2/":"quizzes/sicp-c4-metalinguistic-abstraction--4-2.json","/book/sicp/c4-metalinguistic-abstraction/4-3/":"quizzes/sicp-c4-metalinguistic-abstraction--4-3.json","/book/sicp/c4-metalinguistic-abstraction/4-4/":"quizzes/sicp-c4-metalinguistic-abstraction--4-4.json","/book/sicp/c4-metalinguistic-abstraction/index/":"quizzes/sicp-c4-metalinguistic-abstraction--index.json","/book/sicp/c5-computing-with-register-machines/5-2/":"quizzes/sicp-c5-computing-with-register-machines--5-2.json","/book/sicp/c5-computing-with-register-machines/5-3/":"quizzes/sicp-c5-computing-with-register-machines--5-3.json","/book/sicp/c5-computing-with-register-machines/5-4/":"quizzes/sicp-c5-computing-with-register-machines--5-4.json","/book/sicp/c5-computing-with-register-machines/5-5/":"quizzes/sicp-c5-computing-with-register-machines--5-5.json","/book/sicp/c5-computing-with-register-machines/index/":"quizzes/sicp-c5-computing-with-register-machines--index.json","/book/sicp/c6-backmatter/bayanta-nashr/":"quizzes/sicp-c6-backmatter--bayanta-nashr.json","/book/sicp/c6-backmatter/index/":"quizzes/sicp-c6-backmatter--index.json","/book/sicp/c6-backmatter/lista-ashkal/":"quizzes/sicp-c6-backmatter--lista-ashkal.json","/book/sicp/c6-backmatter/lista-tamrin/":"quizzes/sicp-c6-backmatter--lista-tamrin.json","/book/sql-mystery/index/index/":"quizzes/sql-mystery-index--index.json","/book/sql-mystery/walkthrough/index/":"quizzes/sql-mystery-walkthrough--index.json","/book/tanstack-router/router/adding-pagination/":"quizzes/tanstack-router-router--adding-pagination.json","/book/tanstack-router/router/caching-options/":"quizzes/tanstack-router-router--caching-options.json","/book/tanstack-router/router/caching/":"quizzes/tanstack-router-router--caching.json","/book/tanstack-router/router/catch-all-routes/":"quizzes/tanstack-router-router--catch-all-routes.json","/book/tanstack-router/router/catchboundary/":"quizzes/tanstack-router-router--catchboundary.json","/book/tanstack-router/router/code-based-router/":"quizzes/tanstack-router-router--code-based-router.json","/book/tanstack-router/router/code-splitting/":"quizzes/tanstack-router-router--code-splitting.json","/book/tanstack-router/router/context/":"quizzes/tanstack-router-router--context.json","/book/tanstack-router/router/dynamic-path-segments/":"quizzes/tanstack-router-router--dynamic-path-segments.json","/book/tanstack-router/router/error-handling/":"quizzes/tanstack-router-router--error-handling.json","/book/tanstack-router/router/file-based-router/":"quizzes/tanstack-router-router--file-based-router.json","/book/tanstack-router/router/flat-routes/":"quizzes/tanstack-router-router--flat-routes.json","/book/tanstack-router/router/handling-search-params-errors/":"quizzes/tanstack-router-router--handling-search-params-errors.json","/book/tanstack-router/router/ignored-folders/":"quizzes/tanstack-router-router--ignored-folders.json","/book/tanstack-router/router/index/":"quizzes/tanstack-router-router--index.json","/book/tanstack-router/router/installation/":"quizzes/tanstack-router-router--installation.json","/book/tanstack-router/router/loader-functions-posts-page/":"quizzes/tanstack-router-router--loader-functions-posts-page.json","/book/tanstack-router/router/loading-data-in-parallel-single-blog-post-page/":"quizzes/tanstack-router-router--loading-data-in-parallel-single-blog-post-page.json","/book/tanstack-router/router/loading-data-in-the-background/":"quizzes/tanstack-router-router--loading-data-in-the-background.json","/book/tanstack-router/router/more-on-the-link-component/":"quizzes/tanstack-router-router--more-on-the-link-component.json","/book/tanstack-router/router/more-topics-and-outro/":"quizzes/tanstack-router-router--more-topics-and-outro.json","/book/tanstack-router/router/navigation-links/":"quizzes/tanstack-router-router--navigation-links.json","/book/tanstack-router/router/nesting-routes/":"quizzes/tanstack-router-router--nesting-routes.json","/book/tanstack-router/router/not-found-errors/":"quizzes/tanstack-router-router--not-found-errors.json","/book/tanstack-router/router/optional-parameters/":"quizzes/tanstack-router-router--optional-parameters.json","/book/tanstack-router/router/other-ways-to-navigate-programmatically/":"quizzes/tanstack-router-router--other-ways-to-navigate-programmatically.json","/book/tanstack-router/router/passing-state-in-context/":"quizzes/tanstack-router-router--passing-state-in-context.json","/book/tanstack-router/router/pathless-layouts/":"quizzes/tanstack-router-router--pathless-layouts.json","/book/tanstack-router/router/pending-state-component/":"quizzes/tanstack-router-router--pending-state-component.json","/book/tanstack-router/router/preloading/":"quizzes/tanstack-router-router--preloading.json","/book/tanstack-router/router/protecting-multiple-routes-with-layouts/":"quizzes/tanstack-router-router--protecting-multiple-routes-with-layouts.json","/book/tanstack-router/router/protecting-routes/":"quizzes/tanstack-router-router--protecting-routes.json","/book/tanstack-router/router/search-parameters/":"quizzes/tanstack-router-router--search-parameters.json","/book/tanstack-router/router/validating-search-params-with-zod/":"quizzes/tanstack-router-router--validating-search-params-with-zod.json","/book/use-the-index-luke/sql-anatomy-slow-indexes/index/":"quizzes/use-the-index-luke-sql-anatomy-slow-indexes--index.json","/book/use-the-index-luke/sql-anatomy-the-leaf-nodes/index/":"quizzes/use-the-index-luke-sql-anatomy-the-leaf-nodes--index.json","/book/use-the-index-luke/sql-anatomy-the-tree/index/":"quizzes/use-the-index-luke-sql-anatomy-the-tree--index.json","/book/use-the-index-luke/sql-anatomy/index/":"quizzes/use-the-index-luke-sql-anatomy--index.json","/book/use-the-index-luke/sql-clustering-index-filter-predicates/index/":"quizzes/use-the-index-luke-sql-clustering-index-filter-predicates--index.json","/book/use-the-index-luke/sql-clustering-index-only-scan-covering-index/index/":"quizzes/use-the-index-luke-sql-clustering-index-only-scan-covering-index--index.json","/book/use-the-index-luke/sql-clustering-index-organized-clustered-index/index/":"quizzes/use-the-index-luke-sql-clustering-index-organized-clustered-index--index.json","/book/use-the-index-luke/sql-clustering/index/":"quizzes/use-the-index-luke-sql-clustering--index.json","/book/use-the-index-luke/sql-dml-delete/index/":"quizzes/use-the-index-luke-sql-dml-delete--index.json","/book/use-the-index-luke/sql-dml-insert/index/":"quizzes/use-the-index-luke-sql-dml-insert--index.json","/book/use-the-index-luke/sql-dml-update/index/":"quizzes/use-the-index-luke-sql-dml-update--index.json","/book/use-the-index-luke/sql-dml/index/":"quizzes/use-the-index-luke-sql-dml--index.json","/book/use-the-index-luke/sql-example-schema-db2-join/index/":"quizzes/use-the-index-luke-sql-example-schema-db2-join--index.json","/book/use-the-index-luke/sql-example-schema-db2-performance-testing-scalability/index/":"quizzes/use-the-index-luke-sql-example-schema-db2-performance-testing-scalability--index.json","/book/use-the-index-luke/sql-example-schema-db2-where-clause/index/":"quizzes/use-the-index-luke-sql-example-schema-db2-where-clause--index.json","/book/use-the-index-luke/sql-example-schema-db2/index/":"quizzes/use-the-index-luke-sql-example-schema-db2--index.json","/book/use-the-index-luke/sql-example-schema-mysql-clustering-data/index/":"quizzes/use-the-index-luke-sql-example-schema-mysql-clustering-data--index.json","/book/use-the-index-luke/sql-example-schema-mysql-join/index/":"quizzes/use-the-index-luke-sql-example-schema-mysql-join--index.json","/book/use-the-index-luke/sql-example-schema-mysql-partial-results/index/":"quizzes/use-the-index-luke-sql-example-schema-mysql-partial-results--index.json","/book/use-the-index-luke/sql-example-schema-mysql-sorting-grouping/index/":"quizzes/use-the-index-luke-sql-example-schema-mysql-sorting-grouping--index.json","/book/use-the-index-luke/sql-example-schema-mysql-where-clause/index/":"quizzes/use-the-index-luke-sql-example-schema-mysql-where-clause--index.json","/book/use-the-index-luke/sql-example-schema-mysql/index/":"quizzes/use-the-index-luke-sql-example-schema-mysql--index.json","/book/use-the-index-luke/sql-example-schema-oracle-clustering-data/index/":"quizzes/use-the-index-luke-sql-example-schema-oracle-clustering-data--index.json","/book/use-the-index-luke/sql-example-schema-oracle-dml/index/":"quizzes/use-the-index-luke-sql-example-schema-oracle-dml--index.json","/book/use-the-index-luke/sql-example-schema-oracle-join/index/":"quizzes/use-the-index-luke-sql-example-schema-oracle-join--index.json","/book/use-the-index-luke/sql-example-schema-oracle-partial-results/index/":"quizzes/use-the-index-luke-sql-example-schema-oracle-partial-results--index.json","/book/use-the-index-luke/sql-example-schema-oracle-performance-testing-scalability/index/":"quizzes/use-the-index-luke-sql-example-schema-oracle-performance-testing-scalability--index.json","/book/use-the-index-luke/sql-example-schema-oracle-sorting-grouping/index/":"quizzes/use-the-index-luke-sql-example-schema-oracle-sorting-grouping--index.json","/book/use-the-index-luke/sql-example-schema-oracle-where-clause/index/":"quizzes/use-the-index-luke-sql-example-schema-oracle-where-clause--index.json","/book/use-the-index-luke/sql-example-schema-oracle/index/":"quizzes/use-the-index-luke-sql-example-schema-oracle--index.json","/book/use-the-index-luke/sql-example-schema-postgresql-dml/index/":"quizzes/use-the-index-luke-sql-example-schema-postgresql-dml--index.json","/book/use-the-index-luke/sql-example-schema-postgresql-join/index/":"quizzes/use-the-index-luke-sql-example-schema-postgresql-join--index.json","/book/use-the-index-luke/sql-example-schema-postgresql-partial-results/index/":"quizzes/use-the-index-luke-sql-example-schema-postgresql-partial-results--index.json","/book/use-the-index-luke/sql-example-schema-postgresql-performance-testing-scalability/index/":"quizzes/use-the-index-luke-sql-example-schema-postgresql-performance-testing-scalability--index.json","/book/use-the-index-luke/sql-example-schema-postgresql-sorting-grouping/index/":"quizzes/use-the-index-luke-sql-example-schema-postgresql-sorting-grouping--index.json","/book/use-the-index-luke/sql-example-schema-postgresql-where-clause/index/":"quizzes/use-the-index-luke-sql-example-schema-postgresql-where-clause--index.json","/book/use-the-index-luke/sql-example-schema-postgresql/index/":"quizzes/use-the-index-luke-sql-example-schema-postgresql--index.json","/book/use-the-index-luke/sql-example-schema-sql-server-clustering-data/index/":"quizzes/use-the-index-luke-sql-example-schema-sql-server-clustering-data--index.json","/book/use-the-index-luke/sql-example-schema-sql-server-dml/index/":"quizzes/use-the-index-luke-sql-example-schema-sql-server-dml--index.json","/book/use-the-index-luke/sql-example-schema-sql-server-join/index/":"quizzes/use-the-index-luke-sql-example-schema-sql-server-join--index.json","/book/use-the-index-luke/sql-example-schema-sql-server-partial-results/index/":"quizzes/use-the-index-luke-sql-example-schema-sql-server-partial-results--index.json","/book/use-the-index-luke/sql-example-schema-sql-server-performance-testing-scalability/index/":"quizzes/use-the-index-luke-sql-example-schema-sql-server-performance-testing-scalability--index.json","/book/use-the-index-luke/sql-example-schema-sql-server-sorting-grouping/index/":"quizzes/use-the-index-luke-sql-example-schema-sql-server-sorting-grouping--index.json","/book/use-the-index-luke/sql-example-schema-sql-server-where-clause/index/":"quizzes/use-the-index-luke-sql-example-schema-sql-server-where-clause--index.json","/book/use-the-index-luke/sql-example-schema-sql-server/index/":"quizzes/use-the-index-luke-sql-example-schema-sql-server--index.json","/book/use-the-index-luke/sql-example-schema-sqlbase-join/index/":"quizzes/use-the-index-luke-sql-example-schema-sqlbase-join--index.json","/book/use-the-index-luke/sql-example-schema-sqlbase-where-clause/index/":"quizzes/use-the-index-luke-sql-example-schema-sqlbase-where-clause--index.json","/book/use-the-index-luke/sql-example-schema-sqlbase/index/":"quizzes/use-the-index-luke-sql-example-schema-sqlbase--index.json","/book/use-the-index-luke/sql-example-schema-sqlite-join/index/":"quizzes/use-the-index-luke-sql-example-schema-sqlite-join--index.json","/book/use-the-index-luke/sql-example-schema-sqlite-where-clause/index/":"quizzes/use-the-index-luke-sql-example-schema-sqlite-where-clause--index.json","/book/use-the-index-luke/sql-example-schema-sqlite/index/":"quizzes/use-the-index-luke-sql-example-schema-sqlite--index.json","/book/use-the-index-luke/sql-example-schema/index/":"quizzes/use-the-index-luke-sql-example-schema--index.json","/book/use-the-index-luke/sql-explain-plan-db2-filter-predicates/index/":"quizzes/use-the-index-luke-sql-explain-plan-db2-filter-predicates--index.json","/book/use-the-index-luke/sql-explain-plan-db2-getting-an-execution-plan/index/":"quizzes/use-the-index-luke-sql-explain-plan-db2-getting-an-execution-plan--index.json","/book/use-the-index-luke/sql-explain-plan-db2-operations/index/":"quizzes/use-the-index-luke-sql-explain-plan-db2-operations--index.json","/book/use-the-index-luke/sql-explain-plan-db2/index/":"quizzes/use-the-index-luke-sql-explain-plan-db2--index.json","/book/use-the-index-luke/sql-explain-plan-mysql-access-filter-predicates/index/":"quizzes/use-the-index-luke-sql-explain-plan-mysql-access-filter-predicates--index.json","/book/use-the-index-luke/sql-explain-plan-mysql-getting-an-execution-plan/index/":"quizzes/use-the-index-luke-sql-explain-plan-mysql-getting-an-execution-plan--index.json","/book/use-the-index-luke/sql-explain-plan-mysql-operations/index/":"quizzes/use-the-index-luke-sql-explain-plan-mysql-operations--index.json","/book/use-the-index-luke/sql-explain-plan-mysql/index/":"quizzes/use-the-index-luke-sql-explain-plan-mysql--index.json","/book/use-the-index-luke/sql-explain-plan-oracle-filter-predicates/index/":"quizzes/use-the-index-luke-sql-explain-plan-oracle-filter-predicates--index.json","/book/use-the-index-luke/sql-explain-plan-oracle-getting-an-execution-plan/index/":"quizzes/use-the-index-luke-sql-explain-plan-oracle-getting-an-execution-plan--index.json","/book/use-the-index-luke/sql-explain-plan-oracle-operations/index/":"quizzes/use-the-index-luke-sql-explain-plan-oracle-operations--index.json","/book/use-the-index-luke/sql-explain-plan-oracle/index/":"quizzes/use-the-index-luke-sql-explain-plan-oracle--index.json","/book/use-the-index-luke/sql-explain-plan-postgres-concrete-planning/index/":"quizzes/use-the-index-luke-sql-explain-plan-postgres-concrete-planning--index.json","/book/use-the-index-luke/sql-explain-plan-postgresql-filter-predicates/index/":"quizzes/use-the-index-luke-sql-explain-plan-postgresql-filter-predicates--index.json","/book/use-the-index-luke/sql-explain-plan-postgresql-getting-an-execution-plan/index/":"quizzes/use-the-index-luke-sql-explain-plan-postgresql-getting-an-execution-plan--index.json","/book/use-the-index-luke/sql-explain-plan-postgresql-operations/index/":"quizzes/use-the-index-luke-sql-explain-plan-postgresql-operations--index.json","/book/use-the-index-luke/sql-explain-plan-postgresql/index/":"quizzes/use-the-index-luke-sql-explain-plan-postgresql--index.json","/book/use-the-index-luke/sql-explain-plan-sql-server-filter-predicates/index/":"quizzes/use-the-index-luke-sql-explain-plan-sql-server-filter-predicates--index.json","/book/use-the-index-luke/sql-explain-plan-sql-server-getting-an-execution-plan/index/":"quizzes/use-the-index-luke-sql-explain-plan-sql-server-getting-an-execution-plan--index.json","/book/use-the-index-luke/sql-explain-plan-sql-server-operations/index/":"quizzes/use-the-index-luke-sql-explain-plan-sql-server-operations--index.json","/book/use-the-index-luke/sql-explain-plan-sql-server/index/":"quizzes/use-the-index-luke-sql-explain-plan-sql-server--index.json","/book/use-the-index-luke/sql-explain-plan-sqlbase-getting-an-execution-plan/index/":"quizzes/use-the-index-luke-sql-explain-plan-sqlbase-getting-an-execution-plan--index.json","/book/use-the-index-luke/sql-explain-plan-sqlbase-operations/index/":"quizzes/use-the-index-luke-sql-explain-plan-sqlbase-operations--index.json","/book/use-the-index-luke/sql-explain-plan-sqlbase/index/":"quizzes/use-the-index-luke-sql-explain-plan-sqlbase--index.json","/book/use-the-index-luke/sql-explain-plan-sqlite-getting-an-execution-plan/index/":"quizzes/use-the-index-luke-sql-explain-plan-sqlite-getting-an-execution-plan--index.json","/book/use-the-index-luke/sql-explain-plan-sqlite-operations/index/":"quizzes/use-the-index-luke-sql-explain-plan-sqlite-operations--index.json","/book/use-the-index-luke/sql-explain-plan-sqlite/index/":"quizzes/use-the-index-luke-sql-explain-plan-sqlite--index.json","/book/use-the-index-luke/sql-explain-plan/index/":"quizzes/use-the-index-luke-sql-explain-plan--index.json","/book/use-the-index-luke/sql-glossary-clustered-index/index/":"quizzes/use-the-index-luke-sql-glossary-clustered-index--index.json","/book/use-the-index-luke/sql-glossary-covering-index/index/":"quizzes/use-the-index-luke-sql-glossary-covering-index--index.json","/book/use-the-index-luke/sql-glossary-execution-plan-explain-plan/index/":"quizzes/use-the-index-luke-sql-glossary-execution-plan-explain-plan--index.json","/book/use-the-index-luke/sql-glossary-heap-table/index/":"quizzes/use-the-index-luke-sql-glossary-heap-table--index.json","/book/use-the-index-luke/sql-glossary-index-clustering-factor/index/":"quizzes/use-the-index-luke-sql-glossary-index-clustering-factor--index.json","/book/use-the-index-luke/sql-glossary-index-filter-predicates/index/":"quizzes/use-the-index-luke-sql-glossary-index-filter-predicates--index.json","/book/use-the-index-luke/sql-glossary-index-only-scan/index/":"quizzes/use-the-index-luke-sql-glossary-index-only-scan--index.json","/book/use-the-index-luke/sql-glossary-index-organized-table/index/":"quizzes/use-the-index-luke-sql-glossary-index-organized-table--index.json","/book/use-the-index-luke/sql-glossary-parsing-query-planning-compiling/index/":"quizzes/use-the-index-luke-sql-glossary-parsing-query-planning-compiling--index.json","/book/use-the-index-luke/sql-glossary-query-optimizer-query-planner/index/":"quizzes/use-the-index-luke-sql-glossary-query-optimizer-query-planner--index.json","/book/use-the-index-luke/sql-glossary-secondary-index/index/":"quizzes/use-the-index-luke-sql-glossary-secondary-index--index.json","/book/use-the-index-luke/sql-glossary/index/":"quizzes/use-the-index-luke-sql-glossary--index.json","/book/use-the-index-luke/sql-join-hash-join-partial-objects/index/":"quizzes/use-the-index-luke-sql-join-hash-join-partial-objects--index.json","/book/use-the-index-luke/sql-join-nested-loops-join-n1-problem/index/":"quizzes/use-the-index-luke-sql-join-nested-loops-join-n1-problem--index.json","/book/use-the-index-luke/sql-join-sort-merge-join/index/":"quizzes/use-the-index-luke-sql-join-sort-merge-join--index.json","/book/use-the-index-luke/sql-join/index/":"quizzes/use-the-index-luke-sql-join--index.json","/book/use-the-index-luke/sql-myth-directory-dynamic-sql-is-slow/index/":"quizzes/use-the-index-luke-sql-myth-directory-dynamic-sql-is-slow--index.json","/book/use-the-index-luke/sql-myth-directory-indexes-can-degenerate/index/":"quizzes/use-the-index-luke-sql-myth-directory-indexes-can-degenerate--index.json","/book/use-the-index-luke/sql-myth-directory-most-selective-first/index/":"quizzes/use-the-index-luke-sql-myth-directory-most-selective-first--index.json","/book/use-the-index-luke/sql-myth-directory-null-cannot-be-indexed/index/":"quizzes/use-the-index-luke-sql-myth-directory-null-cannot-be-indexed--index.json","/book/use-the-index-luke/sql-myth-directory/index/":"quizzes/use-the-index-luke-sql-myth-directory--index.json","/book/use-the-index-luke/sql-partial-results-fetch-next-page/index/":"quizzes/use-the-index-luke-sql-partial-results-fetch-next-page--index.json","/book/use-the-index-luke/sql-partial-results-top-n-queries/index/":"quizzes/use-the-index-luke-sql-partial-results-top-n-queries--index.json","/book/use-the-index-luke/sql-partial-results-window-functions/index/":"quizzes/use-the-index-luke-sql-partial-results-window-functions--index.json","/book/use-the-index-luke/sql-partial-results/index/":"quizzes/use-the-index-luke-sql-partial-results--index.json","/book/use-the-index-luke/sql-preface/index/":"quizzes/use-the-index-luke-sql-preface--index.json","/book/use-the-index-luke/sql-sorting-grouping-indexed-group-by/index/":"quizzes/use-the-index-luke-sql-sorting-grouping-indexed-group-by--index.json","/book/use-the-index-luke/sql-sorting-grouping-indexed-order-by/index/":"quizzes/use-the-index-luke-sql-sorting-grouping-indexed-order-by--index.json","/book/use-the-index-luke/sql-sorting-grouping-order-by-asc-desc-nulls-last/index/":"quizzes/use-the-index-luke-sql-sorting-grouping-order-by-asc-desc-nulls-last--index.json","/book/use-the-index-luke/sql-sorting-grouping/index/":"quizzes/use-the-index-luke-sql-sorting-grouping--index.json","/book/use-the-index-luke/sql-testing-scalability-data-volume/index/":"quizzes/use-the-index-luke-sql-testing-scalability-data-volume--index.json","/book/use-the-index-luke/sql-testing-scalability-response-time-throughput-scaling-horizontal/index/":"quizzes/use-the-index-luke-sql-testing-scalability-response-time-throughput-scaling-horizontal--index.json","/book/use-the-index-luke/sql-testing-scalability-system-load/index/":"quizzes/use-the-index-luke-sql-testing-scalability-system-load--index.json","/book/use-the-index-luke/sql-testing-scalability/index/":"quizzes/use-the-index-luke-sql-testing-scalability--index.json","/book/use-the-index-luke/sql-where-clause-bind-parameters/index/":"quizzes/use-the-index-luke-sql-where-clause-bind-parameters--index.json","/book/use-the-index-luke/sql-where-clause-functions-case-insensitive-search/index/":"quizzes/use-the-index-luke-sql-where-clause-functions-case-insensitive-search--index.json","/book/use-the-index-luke/sql-where-clause-functions-over-indexing/index/":"quizzes/use-the-index-luke-sql-where-clause-functions-over-indexing--index.json","/book/use-the-index-luke/sql-where-clause-functions-user-defined-functions/index/":"quizzes/use-the-index-luke-sql-where-clause-functions-user-defined-functions--index.json","/book/use-the-index-luke/sql-where-clause-functions/index/":"quizzes/use-the-index-luke-sql-where-clause-functions--index.json","/book/use-the-index-luke/sql-where-clause-null-index/index/":"quizzes/use-the-index-luke-sql-where-clause-null-index--index.json","/book/use-the-index-luke/sql-where-clause-null-not-null-constraint/index/":"quizzes/use-the-index-luke-sql-where-clause-null-not-null-constraint--index.json","/book/use-the-index-luke/sql-where-clause-null-partial-index/index/":"quizzes/use-the-index-luke-sql-where-clause-null-partial-index--index.json","/book/use-the-index-luke/sql-where-clause-null/index/":"quizzes/use-the-index-luke-sql-where-clause-null--index.json","/book/use-the-index-luke/sql-where-clause-obfuscation-concatenation/index/":"quizzes/use-the-index-luke-sql-where-clause-obfuscation-concatenation--index.json","/book/use-the-index-luke/sql-where-clause-obfuscation-dates/index/":"quizzes/use-the-index-luke-sql-where-clause-obfuscation-dates--index.json","/book/use-the-index-luke/sql-where-clause-obfuscation-math/index/":"quizzes/use-the-index-luke-sql-where-clause-obfuscation-math--index.json","/book/use-the-index-luke/sql-where-clause-obfuscation-numeric-strings/index/":"quizzes/use-the-index-luke-sql-where-clause-obfuscation-numeric-strings--index.json","/book/use-the-index-luke/sql-where-clause-obfuscation-smart-logic/index/":"quizzes/use-the-index-luke-sql-where-clause-obfuscation-smart-logic--index.json","/book/use-the-index-luke/sql-where-clause-obfuscation/index/":"quizzes/use-the-index-luke-sql-where-clause-obfuscation--index.json","/book/use-the-index-luke/sql-where-clause-partial-and-filtered-indexes/index/":"quizzes/use-the-index-luke-sql-where-clause-partial-and-filtered-indexes--index.json","/book/use-the-index-luke/sql-where-clause-searching-for-ranges-greater-less-between-tuning-sql-access-filter-predicates/index/":"quizzes/use-the-index-luke-sql-where-clause-searching-for-ranges-greater-less-between-tuning-sql-access-filter-predicates--index.json","/book/use-the-index-luke/sql-where-clause-searching-for-ranges-index-merge-performance/index/":"quizzes/use-the-index-luke-sql-where-clause-searching-for-ranges-index-merge-performance--index.json","/book/use-the-index-luke/sql-where-clause-searching-for-ranges-like-performance-tuning/index/":"quizzes/use-the-index-luke-sql-where-clause-searching-for-ranges-like-performance-tuning--index.json","/book/use-the-index-luke/sql-where-clause-searching-for-ranges/index/":"quizzes/use-the-index-luke-sql-where-clause-searching-for-ranges--index.json","/book/use-the-index-luke/sql-where-clause-the-equals-operator-concatenated-keys/index/":"quizzes/use-the-index-luke-sql-where-clause-the-equals-operator-concatenated-keys--index.json","/book/use-the-index-luke/sql-where-clause-the-equals-operator-primary-keys/index/":"quizzes/use-the-index-luke-sql-where-clause-the-equals-operator-primary-keys--index.json","/book/use-the-index-luke/sql-where-clause-the-equals-operator-slow-indexes-part-ii/index/":"quizzes/use-the-index-luke-sql-where-clause-the-equals-operator-slow-indexes-part-ii--index.json","/book/use-the-index-luke/sql-where-clause-the-equals-operator/index/":"quizzes/use-the-index-luke-sql-where-clause-the-equals-operator--index.json","/book/use-the-index-luke/sql-where-clause/index/":"quizzes/use-the-index-luke-sql-where-clause--index.json","/book/xv6/first/index/":"quizzes/xv6-first--index.json","/book/xv6/foreword/index/":"quizzes/xv6-foreword--index.json","/book/xv6/fs/index/":"quizzes/xv6-fs--index.json","/book/xv6/interrupt/index/":"quizzes/xv6-interrupt--index.json","/book/xv6/lock/index/":"quizzes/xv6-lock--index.json","/book/xv6/lock2/index/":"quizzes/xv6-lock2--index.json","/book/xv6/log/index/":"quizzes/xv6-log--index.json","/book/xv6/mem/index/":"quizzes/xv6-mem--index.json","/book/xv6/pgfault/index/":"quizzes/xv6-pgfault--index.json","/book/xv6/references/index/":"quizzes/xv6-references--index.json","/book/xv6/sched/index/":"quizzes/xv6-sched--index.json","/book/xv6/sleep/index/":"quizzes/xv6-sleep--index.json","/book/xv6/sum/index/":"quizzes/xv6-sum--index.json","/book/xv6/trap/index/":"quizzes/xv6-trap--index.json","/book/xv6/unix/index/":"quizzes/xv6-unix--index.json","/book/tanstack-form/form/async-validations/":"quizzes/tanstack-form-form--async-validations.json","/book/tanstack-form/form/breaking-forms-into-smaller-pieces-with-withform-hoc/":"quizzes/tanstack-form-form--breaking-forms-into-smaller-pieces-with-withform-hoc.json","/book/tanstack-form/form/creating-reusable-field-components/":"quizzes/tanstack-form-form--creating-reusable-field-components.json","/book/tanstack-form/form/creating-reusable-form-components/":"quizzes/tanstack-form-form--creating-reusable-form-components.json","/book/tanstack-form/form/creating-reusable-group-of-fields-with-withfieldgroup-hoc/":"quizzes/tanstack-form-form--creating-reusable-group-of-fields-with-withfieldgroup-hoc.json","/book/tanstack-form/form/dynamic-validations/":"quizzes/tanstack-form-form--dynamic-validations.json","/book/tanstack-form/form/field-level-validations/":"quizzes/tanstack-form-form--field-level-validations.json","/book/tanstack-form/form/fields-meta-data/":"quizzes/tanstack-form-form--fields-meta-data.json","/book/tanstack-form/form/first-form/":"quizzes/tanstack-form-form--first-form.json","/book/tanstack-form/form/form-level-validations/":"quizzes/tanstack-form-form--form-level-validations.json","/book/tanstack-form/form/index/":"quizzes/tanstack-form-form--index.json","/book/tanstack-form/form/installation/":"quizzes/tanstack-form-form--installation.json","/book/tanstack-form/form/lazy-loading-form-components/":"quizzes/tanstack-form-form--lazy-loading-form-components.json","/book/tanstack-form/form/linked-fields/":"quizzes/tanstack-form-form--linked-fields.json","/book/tanstack-form/form/notes-on-form-submission/":"quizzes/tanstack-form-form--notes-on-form-submission.json","/book/tanstack-form/form/objects-and-arrays/":"quizzes/tanstack-form-form--objects-and-arrays.json","/book/tanstack-form/form/reactivity-and-listeners/":"quizzes/tanstack-form-form--reactivity-and-listeners.json","/book/tanstack-form/form/refactoring-our-form-and-using-useappform/":"quizzes/tanstack-form-form--refactoring-our-form-and-using-useappform.json","/book/tanstack-form/form/using-shadcn-components/":"quizzes/tanstack-form-form--using-shadcn-components.json","/book/tanstack-form/form/validating-with-zod-refine-and-async/":"quizzes/tanstack-form-form--validating-with-zod-refine-and-async.json","/book/tanstack-form/form/validating-with-zod/":"quizzes/tanstack-form-form--validating-with-zod.json","/book/db-design/appendix-a/index/":"quizzes/db-design-appendix-a--index.json","/book/db-design/appendix-b/index/":"quizzes/db-design-appendix-b--index.json","/book/db-design/appendix-d/index/":"quizzes/db-design-appendix-d--index.json","/book/db-design/chapter-1/index/":"quizzes/db-design-chapter-1--index.json","/book/db-design/chapter-10/index/":"quizzes/db-design-chapter-10--index.json","/book/db-design/chapter-11/index/":"quizzes/db-design-chapter-11--index.json","/book/db-design/chapter-12/index/":"quizzes/db-design-chapter-12--index.json","/book/db-design/chapter-13/index/":"quizzes/db-design-chapter-13--index.json","/book/db-design/chapter-14/index/":"quizzes/db-design-chapter-14--index.json","/book/db-design/chapter-2/index/":"quizzes/db-design-chapter-2--index.json","/book/db-design/chapter-3/index/":"quizzes/db-design-chapter-3--index.json","/book/db-design/chapter-4/index/":"quizzes/db-design-chapter-4--index.json","/book/db-design/chapter-5/index/":"quizzes/db-design-chapter-5--index.json","/book/db-design/chapter-6/index/":"quizzes/db-design-chapter-6--index.json","/book/db-design/chapter-7/index/":"quizzes/db-design-chapter-7--index.json","/book/db-design/chapter-8/index/":"quizzes/db-design-chapter-8--index.json","/book/db-design/chapter-9/index/":"quizzes/db-design-chapter-9--index.json","/book/db-design/chapter-sql-dml/index/":"quizzes/db-design-chapter-sql-dml--index.json","/book/db-design/chapter-sql/index/":"quizzes/db-design-chapter-sql--index.json","/book/hello-algo/chapter_introduction/index/":"quizzes/hello-algo-chapter_introduction--index.json","/book/hello-algo/chapter_computational_complexity/index/":"quizzes/hello-algo-chapter_computational_complexity--index.json","/book/hello-algo/chapter_data_structure/index/":"quizzes/hello-algo-chapter_data_structure--index.json","/book/hello-algo/chapter_array_and_linkedlist/index/":"quizzes/hello-algo-chapter_array_and_linkedlist--index.json","/book/hello-algo/chapter_stack_and_queue/index/":"quizzes/hello-algo-chapter_stack_and_queue--index.json","/book/hello-algo/chapter_hashing/index/":"quizzes/hello-algo-chapter_hashing--index.json","/book/hello-algo/chapter_tree/index/":"quizzes/hello-algo-chapter_tree--index.json","/book/hello-algo/chapter_heap/index/":"quizzes/hello-algo-chapter_heap--index.json","/book/hello-algo/chapter_graph/index/":"quizzes/hello-algo-chapter_graph--index.json","/book/hello-algo/chapter_searching/index/":"quizzes/hello-algo-chapter_searching--index.json","/book/hello-algo/chapter_sorting/index/":"quizzes/hello-algo-chapter_sorting--index.json","/book/hello-algo/chapter_divide_and_conquer/index/":"quizzes/hello-algo-chapter_divide_and_conquer--index.json","/book/hello-algo/chapter_backtracking/index/":"quizzes/hello-algo-chapter_backtracking--index.json","/book/hello-algo/chapter_dynamic_programming/index/":"quizzes/hello-algo-chapter_dynamic_programming--index.json","/book/hello-algo/chapter_greedy/index/":"quizzes/hello-algo-chapter_greedy--index.json","/book/hello-algo/chapter_preface/index/":"quizzes/hello-algo-chapter_preface--index.json","/book/hello-algo/chapter_appendix/index/":"quizzes/hello-algo-chapter_appendix--index.json","/book/devops-roadmap/foundations/index/":"quizzes/devops-roadmap-foundations--index.json","/book/devops-roadmap/general/index/":"quizzes/devops-roadmap-general--index.json","/book/devops-roadmap/growth/index/":"quizzes/devops-roadmap-growth--index.json","/book/devops-roadmap/interview/index/":"quizzes/devops-roadmap-interview--index.json","/book/devops-roadmap/projects/index/":"quizzes/devops-roadmap-projects--index.json","/book/devops-roadmap/projects/deployment-automation/":"quizzes/devops-roadmap-projects--deployment-automation.json","/book/devops-roadmap/projects/kubernetes-operator/":"quizzes/devops-roadmap-projects--kubernetes-operator.json","/book/devops-roadmap/projects/multi-environment-setup/":"quizzes/devops-roadmap-projects--multi-environment-setup.json","/book/devops-roadmap/projects/release-automation/":"quizzes/devops-roadmap-projects--release-automation.json"}'),_t={quizzes:wt};function Hn(p,i,s,n){return i.trim()?(s.throwIfAborted(),new Promise((c,r)=>{const k=new Worker(`${En}/go-browser/runner.js?v=compressed-1`),m=()=>{k.terminate(),s.removeEventListener("abort",h),clearTimeout(v)},h=()=>{m(),r(new DOMException("Execution cancelled","AbortError"))};let v=setTimeout(()=>{m(),r(new Error("انتهت مهلة تحميل محرك Go. تحقق من الاتصال ثم حاول مجدداً."))},9e4);n==null||n("loading"),s.addEventListener("abort",h,{once:!0}),k.onerror=()=>{m(),r(new Error("تعذّر تحميل محرّك Go المحلي. أعد تحميل الصفحة ثم حاول مجدداً."))},k.onmessage=({data:u})=>{if((u==null?void 0:u.ready)===!0){clearTimeout(v),v=setTimeout(()=>{m(),r(new Error("تجاوز البرنامج مهلة التنفيذ داخل المتصفح."))},15e3),n==null||n("running");return}if(m(),typeof(u==null?void 0:u.error)=="string"){r(new Error(/fetch|network|load|initialize/i.test(u.error)?"تعذّر تحميل ملفات محرّك Go المحلي. أعد تحميل الصفحة ثم حاول مجدداً.":u.error));return}if(!(u!=null&&u.result)||typeof u.result!="object"){r(new Error("استجابة محرّك Go غير صالحة."));return}c(u.result)},k.postMessage({action:p,body:i})})):Promise.reject(new Error("اكتب برنامجاً أولاً."))}async function St(p,i,s){const n=await Hn("run",p,i,s);return{errors:n.errors||"",events:[{message:n.output||"",kind:"stdout"},{message:n.stderr||"",kind:"stderr"}].filter(c=>c.message),exitCode:n.errors?1:0}}async function Et(p,i,s){const n=await Hn("format",p,i,s);if(n.error)throw new Error(n.error);if(typeof n.body!="string")throw new Error("استجابة التنسيق غير صالحة.");return n.body}var $t=x('<label for="fallback-editor">محرر نصي بديل</label> <textarea id="fallback-editor" dir="ltr" class="svelte-1q3rgyq"></textarea>',1),Tt=x('<div class="lab-editor svelte-1q3rgyq"><div class="editor-host svelte-1q3rgyq" dir="ltr"></div></div> <!>',1);function Ct(p,i){gn(i,!0);let s,n,c=N(!1);Gn(()=>{let u=!1;async function j(){try{const[{EditorView:T,basicSetup:O},{keymap:E},{go:Q},{oneDark:J}]=await Promise.all([Ne(()=>import("../chunks/apaCrU8p.js"),__vite__mapDeps([5,6,7,8]),import.meta.url),Ne(()=>import("../chunks/DXCoGBcQ.js").then(G=>G.Y),[],import.meta.url),Ne(()=>import("../chunks/DN34H8Xh.js"),__vite__mapDeps([9,7,6,8]),import.meta.url),Ne(()=>import("../chunks/BYANSWY-.js"),__vite__mapDeps([10,6,7]),import.meta.url)]);if(u)return;n=new T({doc:i.value,parent:s,extensions:[E.of([{key:"Shift-Enter",run:()=>(i.onRun(),!0)},{key:"Mod-Enter",run:()=>(i.onFormat(),!0)}]),O,Q(),J,T.contentAttributes.of({"aria-label":"محرر شيفرة Go",dir:"ltr"}),T.theme({"&":{height:"100%",maxWidth:"100%",fontSize:"14px"},".cm-scroller":{overflowX:"auto",fontFamily:'"IBM Plex Mono", monospace'},".cm-content":{maxWidth:"100%"}}),T.updateListener.of(G=>{G.docChanged&&i.onChange(G.state.doc.toString())})]})}catch(T){console.error("Could not load Go editor",T),a(c,!0)}}return j(),()=>{u=!0,n==null||n.destroy(),n=void 0}}),Ve(()=>{const u=i.value;n&&n.state.doc.toString()!==u&&n.dispatch({changes:{from:0,to:n.state.doc.length,insert:u}})});var r=Tt(),k=me(r),m=q(k);$n(m,u=>s=u,()=>s),b(k);var h=l(k,2);{var v=u=>{var j=$t(),T=l(me(j),2);Rn(T),_(()=>{Fn(T,i.value),T.dir=T.dir}),L("input",T,O=>i.onChange(O.currentTarget.value)),g(u,j)};A(h,u=>{e(c)&&u(v)})}_(()=>m.dir=m.dir),g(p,r),bn()}hn(["input"]);const Oe="https://play.golang.org";async function Un(p,i,s,n){if(!i.trim())throw new Error("اكتب برنامجاً أولاً.");if(new TextEncoder().encode(i).length>1e5)throw new Error("الشيفرة أكبر من الحد المسموح (100 كيلوبايت).");const c=n===Oe?[Oe]:[n,Oe];for(const r of c){let k;try{k=await fetch(`${r}/${p}`,{method:"POST",body:new URLSearchParams({body:i,version:"2"}),signal:s})}catch(m){throw s.aborted?m:new Error("تعذّر الوصول إلى خدمة تشغيل Go. تحقّق من الاتصال بالشبكة، أو شغّل الموقع محلياً لاستخدام بوابة التشغيل بدلاً من الاتصال المباشر.",{cause:m})}if(!(r!==Oe&&[404,405].includes(k.status))){if(!k.ok){let m=`تعذّر الاتصال بخدمة Go (${k.status}). حاول مجدداً.`;try{const h=await k.json();zn(h)&&typeof h.Error=="string"&&(m=h.Error)}catch(h){console.warn("Go service returned a non-JSON error",h)}throw new Error(m)}return k.json()}}throw new Error("لا تتوفر خدمة تشغيل Go على هذا الموقع.")}function zn(p){return p!==null&&typeof p=="object"&&!Array.isArray(p)}function Ln(p){return p.length===1?p[0].Content:p.map(i=>`-- ${i.Name} --
${i.Content}
`).join("")}async function At(p,i,s=Oe){const n=await Un("compile",p,i,s);if(!zn(n)||typeof n.Errors!="string"||n.Events!==null&&!Array.isArray(n.Events))throw new Error("وصلت استجابة غير متوقعة من خدمة التشغيل.");const c=Array.isArray(n.Events)?n.Events:[];if(!c.every(r=>zn(r)&&typeof r.Message=="string"&&typeof r.Kind=="string"))throw new Error("تعذّر قراءة مخرجات البرنامج.");return{errors:n.Errors,events:c.map(r=>({message:r.Message,kind:r.Kind})),exitCode:typeof n.Status=="number"?n.Status:0}}async function Mt(p,i,s=Oe){const n=await Un("fmt",p,i,s);if(!zn(n)||typeof n.Error!="string"||typeof n.Body!="string")throw new Error("وصلت استجابة غير متوقعة من خدمة التنسيق.");if(n.Error)throw new Error(n.Error);return n.Body}function It(p){const i=[],s=/^(?:\x00\x00)?IMAGE:([A-Za-z0-9+/=]+)(?:\n|$)/gm;let n=0;for(const c of p.matchAll(s))c.index>n&&i.push({type:"text",value:p.slice(n,c.index)}),i.push({type:"image",value:`data:image/png;base64,${c[1]}`}),n=c.index+c[0].length;return n<p.length&&i.push({type:"text",value:p.slice(n)}),i}var Nt=x('<button class="svelte-kjz7cb">إلغاء</button>'),Ot=x('<span class="lab-warning svelte-kjz7cb">التخزين المحلي غير متاح.</span>'),Bt=x("<button> </button>"),Lt=x('<div class="file-tabs svelte-kjz7cb" role="group" aria-label="ملفات البرنامج"></div>'),Pt=x('<pre class="error svelte-kjz7cb" dir="ltr"> </pre>'),Dt=x('<img class="program-image svelte-kjz7cb" alt="الصورة التي أنتجها برنامج Go"/>'),Rt=x('<pre dir="ltr"> </pre>'),Ft=x('<p class="lab-source svelte-kjz7cb"><a target="_blank" rel="noopener noreferrer">مصدر هذا الدرس في الجولة الأصلية</a></p>'),Gt=x('<div class="lab svelte-kjz7cb"><div class="lab-toolbar svelte-kjz7cb"><label class="engine-label svelte-kjz7cb">التشغيل <select aria-label="محرك تشغيل Go" class="svelte-kjz7cb"><option>Go Playground</option><option>داخل المتصفح</option></select></label> <button class="run svelte-kjz7cb" title="Shift+Enter">▶ تشغيل</button> <button title="Ctrl+Enter أو Cmd+Enter" class="svelte-kjz7cb">تنسيق</button> <button class="svelte-kjz7cb">استعادة الأصل</button> <!> <!></div> <!> <!> <div class="output-panel svelte-kjz7cb" aria-label="نتائج التنفيذ"><p class="output-status svelte-kjz7cb" role="status"> </p> <!> <!></div> <!></div>'),Ht=x('<p class="lab-empty svelte-kjz7cb">هذا الدرس للقراءة فقط؛ جرّب المثال في الدرس التالي.</p>'),Ut=x('<!> <dialog class="reset-dialog svelte-kjz7cb" aria-labelledby="reset-dialog-title" aria-describedby="reset-dialog-description"><h2 id="reset-dialog-title" class="svelte-kjz7cb">استعادة المثال الأصلي؟</h2> <p id="reset-dialog-description" class="svelte-kjz7cb">ستُحذف تعديلاتك على شيفرة هذا الدرس، ويعود المثال كما ورد في الكتاب. لا يتغيّر اختيارك لمحرك التشغيل.</p> <div class="reset-dialog__actions svelte-kjz7cb"><button type="button" class="button button--quiet svelte-kjz7cb" data-cancel-reset="">إلغاء</button> <button type="button" class="button svelte-kjz7cb">استعادة الشيفرة الأصلية</button></div></dialog>',1);function Kt(p,i){gn(i,!0);let s=pn(i,"examples",19,()=>[]),n=N(mn([])),c=N(0),r=N("عدّل الشيفرة ثم اضغط تشغيل."),k=N(""),m=N(mn([])),h=N(!1),v=N(!0),u=N("official"),j=N(void 0);const T="go-tour-ar:engine",O=K(()=>e(n).some((d,y)=>{var w;return d.Content!==((w=s()[y])==null?void 0:w.Content)}));let E,Q,J=0,G=!1;const fe=`${En}/api/go`,ze=()=>`go-tour-ar:v1:${i.storageId}`;function oe(){J+=1,E==null||E.abort(),clearTimeout(Q),E=void 0,a(h,!1)}function se(){a(n,s().map(d=>({...d})),!0),a(c,0),a(m,[],!0),a(k,""),a(r,"عدّل الشيفرة ثم اضغط تشغيل.");try{const d=localStorage.getItem(ze());if(!d)return;const y=JSON.parse(d);Array.isArray(y)&&y.length===e(n).length&&y.every((w,H)=>w&&w.Name===e(n)[H].Name&&typeof w.Content=="string"&&w.Content.length<=1e5)&&a(n,y,!0)}catch(d){console.warn("Could not restore Go Tour edits",d),a(v,!1)}}function ce(){try{localStorage.setItem(ze(),JSON.stringify(e(n)))}catch(d){console.warn("Could not save Go Tour edits",d),a(v,!1)}}function qe(d){a(n,e(n).map((y,w)=>w===e(c)?{...y,Content:d}:y),!0),G&&ce()}function xe(d){if(["official","browser"].includes(d)){a(u,d,!0);try{localStorage.setItem(T,d)}catch(y){console.warn("Could not save Go execution preference",y),a(v,!1)}}}function C(){var d;!e(O)||e(h)||(e(j).showModal(),(d=e(j).querySelector("[data-cancel-reset]"))==null||d.focus())}function W(){if(!e(O)||e(h)){e(j).close();return}oe(),a(n,s().map(d=>({...d})),!0),a(m,[],!0),a(k,""),a(r,"تمت استعادة المثال الأصلي."),ce(),e(j).close()}async function V(d){if(e(h)||!e(n).length)return;const y=d==="run"?Ln(e(n)):e(n)[e(c)].Content,w=e(c),H=e(n)[w].Content,P=++J,Z=new AbortController;E=Z;let ge=!1;e(u)==="official"&&(Q=setTimeout(()=>{ge=!0,Z.abort()},3e4)),a(h,!0),a(k,""),d==="run"&&a(m,[],!0),a(r,d==="run"?"جارٍ تجميع البرنامج وتشغيله…":"جارٍ تنسيق الشيفرة…",!0);const le=U=>{J===P&&a(r,U==="loading"?"جارٍ تحميل محرك Go المحلي…":d==="run"?"جارٍ تشغيل البرنامج داخل المتصفح…":"جارٍ تنسيق الشيفرة…",!0)};try{if(d==="run"){const U=e(u)==="browser"?await St(y,Z.signal,le):await At(y,Z.signal,fe);if(J!==P)return;a(m,U.events,!0),a(k,U.errors,!0),a(r,U.errors?"تعذّر تجميع البرنامج. راجع الأخطاء أدناه.":U.exitCode!==0?`انتهى البرنامج برمز خروج ${U.exitCode}.`:"اكتمل التشغيل.",!0),Ln(e(n))!==y&&a(r,e(r)+" النتائج تخص الشيفرة قبل آخر تعديل.")}else{const U=e(u)==="official"?await Mt(y,Z.signal,fe):await Et(y,Z.signal,le);if(J!==P)return;if(e(n)[w].Content!==H){a(r,"تغيّرت الشيفرة أثناء التنسيق؛ أعد المحاولة للحفاظ على تعديلاتك.");return}a(n,e(n).map((be,je)=>je===w?{...be,Content:U}:be),!0),ce(),a(r,"تم التنسيق باستخدام gofmt.")}}catch(U){if(J!==P)return;a(k,ge?"انتهت مهلة الاتصال. حاول مجدداً.":U instanceof Error&&U.name!=="AbortError"?U.message:"أُلغي الطلب.",!0),a(r,"لم تكتمل العملية.")}finally{J===P&&(a(h,!1),E=void 0,clearTimeout(Q))}}function Ee(d){var H,P;if(!(d.target instanceof Element))return;const y=d.target.closest(".reader-content a[data-tour-action]");if(!y)return;const w=y.getAttribute("data-tour-action");if(w!=="modules"){if(d.preventDefault(),w==="run")V("run");else if(w==="format")V("format");else if(w==="syntax")(H=document.querySelector(".editor-host .cm-content"))==null||H.focus();else if(w==="editor")(P=document.querySelector(".editor-host .cm-content"))==null||P.focus();else if(w==="previous"||w==="next"){const Z=w==="next"?i.onNext:i.onPrevious;Z&&Z()}}}function $e(d){var y,w,H;(y=e(j))!=null&&y.open||d.target instanceof Element&&d.target.closest('input, textarea, select, [contenteditable="true"]')||(d.key==="PageDown"?(d.preventDefault(),(w=i.onNext)==null||w.call(i)):d.key==="PageUp"&&(d.preventDefault(),(H=i.onPrevious)==null||H.call(i)))}Gn(()=>{G=!0;try{const d=localStorage.getItem(T);(d==="browser"||d==="official")&&a(u,d,!0)}catch(d){console.warn("Could not restore Go execution preference",d),a(v,!1)}return se(),window.addEventListener("click",Ee),window.addEventListener("keydown",$e),()=>{G=!1,window.removeEventListener("click",Ee),window.removeEventListener("keydown",$e),oe()}});var Pe=Ut(),Te=me(Pe);{var De=d=>{var y=Gt(),w=q(y),H=q(w),P=l(q(H)),Z=q(P);Z.value=Z.__value="official";var ge=l(Z);ge.value=ge.__value="browser",b(P);var le;ft(P),b(H);var U=l(H,2),be=l(U,2),je=l(be,2),ve=l(je,2);{var Je=$=>{var B=Nt();L("click",B,()=>{oe(),a(r,"أُلغي التنفيذ.")}),g($,B)};A(ve,$=>{e(h)&&$(Je)})}var we=l(ve,2);{var Ze=$=>{var B=Ot();g($,B)};A(we,$=>{e(v)||$(Ze)})}b(w);var Ae=l(w,2);{var Qe=$=>{var B=Lt();Be(B,21,()=>e(n),Le,(ae,Ie,Se)=>{var ne=Bt();let he;var Ue=F(ne,!0);_(()=>{I(ne,"aria-pressed",e(c)===Se),he=ie(ne,1,"svelte-kjz7cb",null,he,{chosen:e(c)===Se}),R(Ue,e(Ie).Name)}),L("click",ne,()=>a(c,Se,!0)),g(ae,ne)}),b(B),g($,B)};A(Ae,$=>{e(n).length>1&&$(Qe)})}var en=l(Ae,2);Ye(en,()=>`${i.storageId}:${e(c)}`,$=>{Ct($,{get value(){return e(n)[e(c)].Content},onChange:qe,onRun:()=>V("run"),onFormat:()=>V("format")})});var _e=l(en,2),He=q(_e),Me=F(He,!0),nn=l(He,2);{var tn=$=>{var B=Pt(),ae=F(B,!0);_(()=>{R(ae,e(k)),B.dir=B.dir}),g($,B)};A(nn,$=>{e(k)&&$(tn)})}var yn=l(nn,2);Be(yn,17,()=>e(m),Le,($,B)=>{var ae=kn(),Ie=me(ae);Be(Ie,17,()=>It(e(B).message),Le,(Se,ne)=>{var he=kn(),Ue=me(he);{var sn=de=>{var re=Dt();_(()=>I(re,"src",e(ne).value)),g(de,re)},qn=de=>{var re=Rt();let an;var xn=F(re,!0);_(()=>{an=ie(re,1,"svelte-kjz7cb",null,an,{error:e(B).kind==="stderr"}),R(xn,e(ne).value),re.dir=re.dir}),g(de,re)};A(Ue,de=>{e(ne).type==="image"?de(sn):de(qn,-1)})}g(Se,he)}),g($,ae)}),b(_e);var on=l(_e,2);{var fn=$=>{var B=Ft(),ae=F(B);_(()=>I(ae,"href",i.sourceUrl)),g($,B)};A(on,$=>{i.sourceUrl&&$(fn)})}b(y),_(()=>{P.disabled=e(h),le!==(le=e(u))&&(P.value=(P.__value=le)??"",qt(P,le)),U.disabled=e(h),be.disabled=e(h),je.disabled=!e(O)||e(h),R(Me,e(r))}),L("change",P,$=>xe($.currentTarget.value)),L("click",U,()=>V("run")),L("click",be,()=>V("format")),L("click",je,C),g(d,y)},Re=d=>{var y=Ht();g(d,y)};A(Te,d=>{e(n).length?d(De):d(Re,-1)})}var Fe=l(Te,2),Ge=l(q(Fe),4),Xe=q(Ge),Ce=l(Xe,2);b(Ge),b(Fe),$n(Fe,d=>a(j,d),()=>e(j)),L("click",Xe,()=>e(j).close()),L("click",Ce,W),g(p,Pe),bn()}hn(["change","click"]);var Wt=x('<button type="button" class="svelte-2jkcx0"> </button>'),Yt=x('<a target="_blank" rel="noreferrer" class="svelte-2jkcx0">الدرس الرسمي</a>'),Vt=x('<p class="err svelte-2jkcx0" dir="ltr"> </p>'),Xt=x('<section class="lab svelte-2jkcx0" aria-label="محرر Svelte الحي"><div class="bar svelte-2jkcx0"><strong>المحرر الحي</strong> <button type="button" class="svelte-2jkcx0">تشغيل</button> <button type="button" class="svelte-2jkcx0">إعادة البداية</button> <!> <!></div> <textarea dir="ltr" lang="en" aria-label="شيفرة مكوّن Svelte" spellcheck="false" class="svelte-2jkcx0"></textarea> <!> <iframe title="نتيجة مكوّن Svelte" sandbox="allow-scripts" class="svelte-2jkcx0"></iframe></section>');function Pn(p,i){gn(i,!0);let s=pn(i,"starter",3,""),n=pn(i,"solution",3,""),c=pn(i,"sourceUrl",3,""),r=N(mn(s())),k=N(""),m=N(""),h=N(!1),v,u=N(!1);async function j(){try{const{compile:C}=await Ne(async()=>{const{compile:$e}=await import("../chunks/DTH1YUHA.js");return{compile:$e}},__vite__mapDeps([11,2,12,13]),import.meta.url),{js:W,css:V}=C(e(r),{generate:"client",dev:!1}),Ee=W.code.replaceAll("from 'svelte/internal/client'","from 'https://esm.sh/svelte@5.20.0/internal/client'").replaceAll('from "svelte/internal/client"',"from 'https://esm.sh/svelte@5.20.0/internal/client'").replaceAll("from 'svelte/internal/disclose-version'","from 'https://esm.sh/svelte@5.20.0/internal/disclose-version'").replaceAll("from 'svelte'","from 'https://esm.sh/svelte@5.20.0'");a(k,""),a(m,`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>body{font-family:system-ui,sans-serif;padding:1rem}${(V==null?void 0:V.code)??""}</style></head><body><div id="app"></div><script type="module">
import { mount } from 'https://esm.sh/svelte@5.20.0';
${Ee.replace("export default function","function Component")}
mount(Component, { target: document.getElementById('app') });
<\/script></body></html>`)}catch(C){a(k,String((C==null?void 0:C.message)??C),!0)}}function T(C){a(r,C,!0),clearTimeout(v),v=setTimeout(j,600)}Ve(()=>{a(u,!0),j()});var O=Xt(),E=q(O),Q=l(q(E),2),J=l(Q,2),G=l(J,2);{var fe=C=>{var W=Wt(),V=F(W,!0);_(()=>R(V,e(h)?"إخفاء الحل":"عرض حل الكورس")),L("click",W,()=>{a(h,!e(h)),e(h)&&(a(r,n()),j())}),g(C,W)};A(G,C=>{n()&&C(fe)})}var ze=l(G,2);{var oe=C=>{var W=Yt();_(()=>I(W,"href",c())),g(C,W)};A(ze,C=>{c()&&C(oe)})}b(E);var se=l(E,2);Rn(se);var ce=l(se,2);{var qe=C=>{var W=Vt(),V=F(W,!0);_(()=>{R(V,e(k)),W.dir=W.dir}),g(C,W)};A(ce,C=>{e(k)&&C(qe)})}var xe=l(ce,2);b(O),_(()=>{Fn(se,e(u)?e(r):""),se.dir=se.dir,I(xe,"srcdoc",e(m))}),L("click",Q,j),L("click",J,()=>{a(r,s()),j()}),L("input",se,C=>T(C.currentTarget.value)),g(p,O),bn()}hn(["click","input"]);const Jt={"svelte-tutorial/introduction/your-first-component":{starter:`<h1>Hello world!</h1>
`,solution:""},"svelte-tutorial/introduction/dynamic-attributes":{starter:`<script>
	let src = '/tutorial/image.gif';
<\/script>

<img />
`,solution:""},"svelte-tutorial/introduction/styling":{starter:`<p>This is a paragraph.</p>

<style>
	/* Write your CSS here */
</style>
`,solution:""},"svelte-tutorial/introduction/nested-components":{starter:`<p>This is a paragraph.</p>

<style>
	p {
		color: goldenrod;
		font-family: 'Comic Sans MS', cursive;
		font-size: 2em;
	}
</style>
`,solution:""},"svelte-tutorial/introduction/html-tags":{starter:`<script>
	let string = \`this string contains some <strong>HTML!!!</strong>\`;
<\/script>

<p>{string}</p>
`,solution:""},"svelte-tutorial/reactivity/deep-state":{starter:`<script>
	let numbers = [1, 2, 3, 4];

	function addNumber() {
		// TODO implement
	}
<\/script>

<p>{numbers.join(' + ')} = ...</p>

<button onclick={addNumber}>
	Add a number
</button>
`,solution:""},"svelte-tutorial/reactivity/derived-state":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/reactivity/inspecting-state":{starter:`<script>
	let numbers = $state([1, 2, 3, 4]);
	let total = $derived(numbers.reduce((t, n) => t + n, 0));

	function addNumber() {
		numbers.push(numbers.length + 1);
		console.log(numbers);
	}
<\/script>

<p>{numbers.join(' + ')} = {total}</p>

<button onclick={addNumber}>
	Add a number
</button>
`,solution:""},"svelte-tutorial/reactivity/effects":{starter:`<script>
	let elapsed = $state(0);
	let interval = $state(1000);
<\/script>

<button onclick={() => interval /= 2}>speed up</button>
<button onclick={() => interval *= 2}>slow down</button>

<p>elapsed: {elapsed}</p>
`,solution:""},"svelte-tutorial/reactivity/universal-reactivity":{starter:`<script>
	import Counter from './Counter.svelte';
<\/script>

<Counter />
<Counter />
<Counter />
`,solution:""},"svelte-tutorial/props/default-values":{starter:`<script>
	import Nested from './Nested.svelte';
<\/script>

<Nested answer={42} />
`,solution:""},"svelte-tutorial/props/spread-props":{starter:`<script>
	import PackageInfo from './PackageInfo.svelte';

	const pkg = {
		name: 'svelte',
		version: 5,
		description: 'blazing fast',
		website: 'https://svelte.dev'
	};
<\/script>

<PackageInfo
	version={pkg.version}
	description={pkg.description}
	website={pkg.website}
/>
`,solution:""},"svelte-tutorial/logic/else-blocks":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/logic/else-if-blocks":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/logic/each-blocks":{starter:`<script>
	const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet'];
	let selected = $state(colors[0]);
<\/script>

<h1 style="color: {selected}">Pick a colour</h1>

<div>
	<button
		style="background: red"
		aria-label="red"
		aria-current={selected === 'red'}
		onclick={() => selected = 'red'}
	></button>

	<button
		style="background: orange"
		aria-label="orange"
		aria-current={selected === 'orange'}
		onclick={() => selected = 'orange'}
	></button>

	<button
		style="background: yellow"
		aria-label="yellow"
		aria-current={selected === 'yellow'}
		onclick={() => selected = 'yellow'}
	></button>

	<!-- TODO add the rest of the colours -->
	<button></button>
	<button></button>
	<button></button>
	<button></button>
</div>

<style>
	h1 {
		font-size: 2rem;
		font-weight: 700;
		transition: color 0.2s;
	}

	div {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		grid-gap: 5px;
		max-width: 400px;
	}

	button {
		aspect-ratio: 1;
		border-radius: 50%;
		background: var(--color, #fff);
		transform: translate(-2px,-2px);
		filter: drop-shadow(2px 2px 3px rgba(0,0,0,0.2));
		transition: all 0.1s;
		color: black;
		font-weight: 700;
		font-size: 2rem;
	}

	button[aria-current="true"] {
		transform: none;
		filter: none;
		box-shadow: inset 3px 3px 4px rgba(0,0,0,0.2);
	}
</style>
`,solution:""},"svelte-tutorial/logic/keyed-each-blocks":{starter:`<script>
	import Thing from './Thing.svelte';

	let things = $state([
		{ id: 1, name: 'apple' },
		{ id: 2, name: 'banana' },
		{ id: 3, name: 'carrot' },
		{ id: 4, name: 'doughnut' },
		{ id: 5, name: 'egg' }
	]);
<\/script>

<button onclick={() => things.shift()}>
	Remove first thing
</button>

{#each things as thing}
	<Thing name={thing.name} />
{/each}
`,solution:""},"svelte-tutorial/logic/await-blocks":{starter:`<script>
	import { roll } from './utils.js';

	let promise = $state(roll());
<\/script>

<button onclick={() => promise = roll()}>
	roll the dice
</button>

<p>...rolling</p>
`,solution:""},"svelte-tutorial/events/inline-handlers":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/events/capturing":{starter:'<div onkeydown={(e) => alert(`<div> ${e.key}`)} role="presentation">\n	<input onkeydown={(e) => alert(`<input> ${e.key}`)} />\n</div>\n',solution:""},"svelte-tutorial/events/component-events":{starter:`<script>
	import Stepper from './Stepper.svelte';

	let value = $state(0);
<\/script>

<p>The current value is {value}</p>

<Stepper />
`,solution:""},"svelte-tutorial/events/spreading-events":{starter:`<script>
	import BigRedButton from './BigRedButton.svelte';
	import horn from './horn.mp3';

	const audio = new Audio();
	audio.src = horn;

	function honk() {
		audio.load();
		audio.play();
	}
<\/script>

<BigRedButton onclick={honk} />
`,solution:""},"svelte-tutorial/bindings/numeric-inputs":{starter:`<script>
	let a = $state(1);
	let b = $state(2);
<\/script>

<label>
	<input type="number" value={a} min="0" max="10" />
	<input type="range" value={a} min="0" max="10" />
</label>

<label>
	<input type="number" value={b} min="0" max="10" />
	<input type="range" value={b} min="0" max="10" />
</label>

<p>{a} + {b} = {a + b}</p>
`,solution:""},"svelte-tutorial/bindings/checkbox-inputs":{starter:`<script>
	let yes = $state(false);
<\/script>

<label>
	<input type="checkbox" checked={yes} />
	Yes! Send me regular email spam
</label>

{#if yes}
	<p>
		Thank you. We will bombard your inbox and sell
		your personal details.
	</p>
{:else}
	<p>
		You must opt in to continue. If you're not
		paying, you're the product.
	</p>
{/if}

<button disabled={!yes}>Subscribe</button>
`,solution:""},"svelte-tutorial/bindings/select-bindings":{starter:`<script>
	let questions = [
		{
			id: 1,
			text: \`Where did you go to school?\`
		},
		{
			id: 2,
			text: \`What is your mother's name?\`
		},
		{
			id: 3,
			text: \`What is another personal fact that an attacker could easily find with Google?\`
		}
	];

	let selected = $state();

	let answer = $state('');

	function handleSubmit(e) {
		e.preventDefault();

		alert(
			\`answered question \${selected.id} (\${selected.text}) with "\${answer}"\`
		);
	}
<\/script>

<h2>Insecurity questions</h2>

<form onsubmit={handleSubmit}>
	<select
		value={selected}
		onchange={() => (answer = '')}
	>
		{#each questions as question}
			<option value={question}>
				{question.text}
			</option>
		{/each}
	</select>

	<input bind:value={answer} />

	<button disabled={!answer} type="submit">
		Submit
	</button>
</form>

<p>
	selected question {selected
		? selected.id
		: '[waiting...]'}
</p>
`,solution:""},"svelte-tutorial/bindings/group-inputs":{starter:`<script>
	let scoops = $state(1);
	let flavours = $state([]);

	const formatter = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });
<\/script>

<h2>Size</h2>

{#each [1, 2, 3] as number}
	<label>
		<input
			type="radio"
			name="scoops"
			value={number}
		/>

		{number} {number === 1 ? 'scoop' : 'scoops'}
	</label>
{/each}

<h2>Flavours</h2>

{#each ['cookies and cream', 'mint choc chip', 'raspberry ripple'] as flavour}
	<label>
		<input
			type="checkbox"
			name="flavours"
			value={flavour}
		/>

		{flavour}
	</label>
{/each}

{#if flavours.length === 0}
	<p>Please select at least one flavour</p>
{:else if flavours.length > scoops}
	<p>Can't order more flavours than scoops!</p>
{:else}
	<p>
		You ordered {scoops} {scoops === 1 ? 'scoop' : 'scoops'}
		of {formatter.format(flavours)}
	</p>
{/if}
`,solution:""},"svelte-tutorial/bindings/multiple-select-bindings":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/bindings/textarea-inputs":{starter:`<script>
	import { marked } from 'marked';

	let value = $state(\`Some words are *italic*, some are **bold**\\n\\n- lists\\n- are\\n- cool\`);
<\/script>

<div class="grid">
	input
	<textarea {value}></textarea>

	output
	<div>{@html marked(value)}</div>
</div>

<style>
	.grid {
		display: grid;
		grid-template-columns: 5em 1fr;
		grid-template-rows: 1fr 1fr;
		grid-gap: 1em;
		height: 100%;
	}

	textarea {
		flex: 1;
		resize: none;
	}
</style>
`,solution:""},"svelte-tutorial/classes-and-styles/styles":{starter:`<script>
	let flipped = $state(false);
<\/script>

<div class="container">
	Flip the card
	<button
		class="card"
		onclick={() => flipped = !flipped}
	>
		<div class="front">
			<span class="symbol">♠</span>
		</div>
		<div class="back">
			<div class="pattern"></div>
		</div>
	</button>
</div>

<style>
	.container {
		display: flex;
		flex-direction: column;
		gap: 1em;
		height: 100%;
		align-items: center;
		justify-content: center;
		perspective: 100vh;
	}

	.card {
		position: relative;
		aspect-ratio: 2.5 / 3.5;
		font-size: min(1vh, 0.25rem);
		height: 80em;
		background: var(--bg-1);
		border-radius: 2em;
		transform: rotateY(180deg);
		transition: transform 0.4s;
		transform-style: preserve-3d;
		padding: 0;
		user-select: none;
		cursor: pointer;
	}

	.front, .back {
		display: flex;
		align-items: center;
		justify-content: center;
		position: absolute;
		width: 100%;
		height: 100%;
		left: 0;
		top: 0;
		backface-visibility: hidden;
		border-radius: 2em;
		border: 1px solid var(--fg-2);
		box-sizing: border-box;
		padding: 2em;
	}

	.front {
		background: url(./svelte-logo.svg) no-repeat 5em 5em, url(./svelte-logo.svg) no-repeat calc(100% - 5em) calc(100% - 5em);
		background-size: 8em 8em, 8em 8em;
	}

	.back {
		transform: rotateY(180deg);
	}

	.symbol {
		font-size: 30em;
		color: black;
	}

	.pattern {
		width: 100%;
		height: 100%;
		background-color: var(--bg-2);
		/* pattern from https://projects.verou.me/css3patterns/#marrakesh */
		background-image:
		radial-gradient(var(--bg-3) 0.9em, transparent 1em),
		repeating-radial-gradient(var(--bg-3) 0, var(--bg-3) 0.4em, transparent 0.5em, transparent 2em, var(--bg-3) 2.1em, var(--bg-3) 2.5em, transparent 2.6em, transparent 5em);
		background-size: 3em 3em, 9em 9em;
		background-position: 0 0;
		border-radius: 1em;
	}
</style>
`,solution:""},"svelte-tutorial/classes-and-styles/component-styles":{starter:`<script>
	import Box from './Box.svelte';
<\/script>

<div class="boxes">
	<Box />
	<Box />
	<Box />
</div>`,solution:""},"svelte-tutorial/attachments/attachment-factories":{starter:`<script>
	import tippy from 'tippy.js';

	let content = $state('Hello!');

	function tooltip(node) {
		const tooltip = tippy(node);
		return tooltip.destroy;
	}
<\/script>

<input bind:value={content} />

<button {@attach tooltip}>
	Hover me
</button>

<style>
	:global {
		[data-tippy-root] {
			--bg: #666;
			background-color: var(--bg);
			color: white;
			border-radius: 0.2rem;
			padding: 0.2rem 0.6rem;
			filter: drop-shadow(1px 1px 3px rgb(0 0 0 / 0.1));

			* {
				transition: none;
			}
		}

		[data-tippy-root]::before {
			--size: 0.4rem;
			content: '';
			position: absolute;
			left: calc(50% - var(--size));
			top: calc(-2 * var(--size) + 1px);
			border: var(--size) solid transparent;
			border-bottom-color: var(--bg);
		}
	}
</style>
`,solution:""},"svelte-tutorial/transitions/adding-parameters-to-transitions":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/transitions/in-and-out":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/transitions/custom-css-transitions":{starter:`<script>
	import { fade } from 'svelte/transition';

	let visible = $state(true);

	function spin(node, { duration }) {
		return {
			duration,
			css: (t, u) => \`\`
		};
	}
<\/script>

<label>
	<input type="checkbox" bind:checked={visible} />
	visible
</label>

{#if visible}
	<div
		class="centered"
		in:spin={{ duration: 8000 }}
		out:fade
	>
		<span>transitions!</span>
	</div>
{/if}

<style>
	.centered {
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
	}

	span {
		position: absolute;
		transform: translate(-50%, -50%);
		font-size: 4em;
	}
</style>
`,solution:""},"svelte-tutorial/transitions/custom-js-transitions":{starter:`<script>
	let visible = $state(false);

	function typewriter(node, { speed = 1 }) {
		const valid = node.childNodes.length === 1 && node.childNodes[0].nodeType === Node.TEXT_NODE;

		if (!valid) {
			throw new Error(\`This transition only works on elements with a single text node child\`);
		}

		return {};
	}
<\/script>

<label>
	<input type="checkbox" bind:checked={visible} />
	visible
</label>

{#if visible}
	<p transition:typewriter>
		The quick brown fox jumps over the lazy dog
	</p>
{/if}
`,solution:""},"svelte-tutorial/transitions/transition-events":{starter:`<script>
	import { fly } from 'svelte/transition';

	let visible = $state(true);
	let status = $state('waiting...');
<\/script>

<p>status: {status}</p>

<label>
	<input type="checkbox" bind:checked={visible} />
	visible
</label>

{#if visible}
	<p
		transition:fly={{ y: 200, duration: 2000 }}
	>
		Flies in and out
	</p>
{/if}
`,solution:""},"svelte-tutorial/transitions/global-transitions":{starter:`<script>
	import { slide } from 'svelte/transition';

	let items = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

	let showItems = $state(true);
	let i = $state(5);
<\/script>

<label>
	<input type="checkbox" bind:checked={showItems} />
	show list
</label>

<label>
	<input type="range" bind:value={i} max="10" />
</label>

{#if showItems}
	{#each items.slice(0, i) as item}
		<div transition:slide>
			{item}
		</div>
	{/each}
{/if}

<style>
	div {
		padding: 0.5em 0;
		border-top: 1px solid #eee;
	}
</style>
`,solution:""},"svelte-tutorial/transitions/key-blocks":{starter:`<script>
	import { typewriter } from './transition.js';
	import { messages } from './loading-messages.js';

	let i = $state(-1);

	$effect(() => {
		const interval = setInterval(() => {
			i += 1;
			i %= messages.length;
		}, 2500);

		return () => {
			clearInterval(interval);
		};
	});
<\/script>

<h1>loading...</h1>

<p in:typewriter={{ speed: 10 }}>
	{messages[i] || ''}
</p>
`,solution:""},"svelte-tutorial/adv-advanced-reactivity/reactive-classes":{starter:`<script>
	const MAX_SIZE = 200;

	class Box {
		width = 0;
		height = 0;
		area = 0;

		constructor(width, height) {
			this.width = width;
			this.height = height;
		}

		embiggen(amount) {
			this.width += amount;
			this.height += amount;
		}
	}

	const box = new Box(100, 100);
<\/script>

<label>
	<input type="range" bind:value={box.width} min={0} max={MAX_SIZE} />
	{box.width}
</label>

<label>
	<input type="range" bind:value={box.height} min={0} max={MAX_SIZE} />
	{box.height}
</label>

<button onclick={() => box.embiggen(10)}>embiggen</button>

<hr>

<div
	class="box"
	style:width="{box.width}px"
	style:height="{box.height}px"
>
	{box.area}
</div>

<style>
	label {
		display: flex;
		align-items: center;
	}

	hr {
		margin: 1em 0;
		border: none;
		border-bottom: 1px solid #888;
	}

	.box {
		background: radial-gradient(at 25% 25%, hsl(15 100 60), hsl(15 100 50)) ;
		border-radius: 2px;
		filter: drop-shadow(0 0 10px hsl(15 100 50 / 0.3));
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}
</style>
`,solution:""},"svelte-tutorial/adv-advanced-reactivity/getters-and-setters":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/adv-advanced-reactivity/reactive-builtins":{starter:`<script>
	let date = new Date();

	const pad = (n) => n < 10 ? '0' + n : n;

	$effect(() => {
		const interval = setInterval(() => {
			date.setTime(Date.now());
		}, 1000);

		return () => {
			clearInterval(interval);
		};
	});
<\/script>

<p>The time is {date.getHours()}:{pad(date.getMinutes())}:{pad(date.getSeconds())}</p>
`,solution:""},"svelte-tutorial/adv-advanced-reactivity/stores":{starter:`<script>
	import Counter from './Counter.svelte';
<\/script>

<Counter />
<Counter />
<Counter />
`,solution:""},"svelte-tutorial/adv-snippets/passing-snippets":{starter:`<script>
	import FilteredList from './FilteredList.svelte';
	import { colors } from './data.js';
<\/script>

<FilteredList
	data={colors}
	field="name"
></FilteredList>

{#snippet header()}
	<header>
		<span class="color"></span>
		<span class="name">name</span>
		<span class="hex">hex</span>
		<span class="rgb">rgb</span>
		<span class="hsl">hsl</span>
	</header>
{/snippet}

{#snippet row(d)}
	<div class="row">
		<span class="color" style="background-color: {d.hex}"></span>
		<span class="name">{d.name}</span>
		<span class="hex">{d.hex}</span>
		<span class="rgb">{d.rgb}</span>
		<span class="hsl">{d.hsl}</span>
	</div>
{/snippet}

<style>
	header, .row {
		display: grid;
		align-items: center;
		grid-template-columns: 2em 4fr 3fr;
		gap: 1em;
		padding: 0.1em;
		background: var(--bg-1);
		border-radius: 0.2em;
	}

	header {
		font-weight: bold;
	}

	.row:hover {
		background: var(--bg-2);
	}

	.color {
		aspect-ratio: 1;
		height: 100%;
		border-radius: 0.1em;
	}

	.rgb, .hsl {
		display: none;
	}

	@media (min-width: 40rem) {
		header, .row {
			grid-template-columns: 2em 4fr 3fr 3fr;
		}

		.rgb {
			display: block;
		}
	}

	@media (min-width: 60rem) {
		header, .row {
			grid-template-columns: 2em 4fr 3fr 3fr 3fr;
		}

		.hsl {
			display: block;
		}
	}
</style>
`,solution:""},"svelte-tutorial/adv-snippets/implicit-snippet-props":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/adv-motion/springs":{starter:`<script>
	let coords = $state({ x: 50, y: 50 });
	let size = $state(10);
<\/script>

<svg
	onmousemove={(e) => {
		coords = { x: e.clientX, y: e.clientY };
	}}
	onmousedown={() => (size = 30)}
	onmouseup={() => (size = 10)}
	role="presentation"
>
	<circle
		cx={coords.x}
		cy={coords.y}
		r={size}
	></circle>
</svg>

<div class="controls">
	<label>
		<h3>stiffness ({coords.stiffness})</h3>
		<input
			bind:value={coords.stiffness}
			type="range"
			min="0.01"
			max="1"
			step="0.01"
		/>
	</label>

	<label>
		<h3>damping ({coords.damping})</h3>
		<input
			bind:value={coords.damping}
			type="range"
			min="0.01"
			max="1"
			step="0.01"
		/>
	</label>
</div>

<style>
	svg {
		position: absolute;
		width: 100%;
		height: 100%;
		left: 0;
		top: 0;
	}

	circle {
		fill: #ff3e00;
	}

	.controls {
		position: absolute;
		top: 1em;
		right: 1em;
		width: 200px;
		user-select: none;
	}

	.controls input {
		width: 100%;
	}
</style>
`,solution:""},"svelte-tutorial/adv-advanced-bindings/each-block-bindings":{starter:`<script>
	let todos = $state([
		{ done: false, text: 'finish Svelte tutorial' },
		{ done: false, text: 'build an app' },
		{ done: false, text: 'world domination' }
	]);

	function add() {
		todos.push({
			done: false,
			text: ''
		});
	}

	function clear() {
		todos = todos.filter((t) => !t.done);
	}

	let remaining = $derived(todos.filter((t) => !t.done).length);
<\/script>

<div class="centered">
	<h1>todos</h1>

	<ul class="todos">
		{#each todos as todo}
			<li class={{ done: todo.done }}>
				<input
					type="checkbox"
					checked={todo.done}
				/>

				<input
					type="text"
					placeholder="What needs to be done?"
					value={todo.text}
				/>
			</li>
		{/each}
	</ul>

	<p>{remaining} remaining</p>

	<button onclick={add}>
		Add new
	</button>

	<button onclick={clear}>
		Clear completed
	</button>
</div>

<style>
	.centered {
		max-width: 20em;
		margin: 0 auto;
	}

	.done {
		opacity: 0.4;
	}

	li {
		display: flex;
	}

	input[type="text"] {
		flex: 1;
		padding: 0.5em;
		margin: -0.2em 0;
		border: none;
	}
</style>
`,solution:""},"svelte-tutorial/adv-advanced-bindings/media-elements":{starter:`<script>
	import AudioPlayer from './AudioPlayer.svelte';
	import { tracks } from './tracks.js';
<\/script>

<div class="centered">
	{#each tracks as track}
		<AudioPlayer {...track} />
	{/each}
</div>

<style>
	.centered {
		display: flex;
		flex-direction: column;
		height: 100%;
		justify-content: center;
		gap: 0.5em;
		max-width: 40em;
		margin: 0 auto;
	}
</style>`,solution:""},"svelte-tutorial/adv-advanced-bindings/dimensions":{starter:`<script>
	let w = $state();
	let h = $state();
	let size = $state(42);
<\/script>

<label>
	<input type="range" bind:value={size} min="10" max="100" />
	font size ({size}px)
</label>

<div>
	<span style="font-size: {size}px" contenteditable>edit this text</span>
	<span class="size">{w} x {h}px</span>
</div>

<style>
	div {
		position: relative;
		display: inline-block;
		padding: 0.5rem;
		background: hsla(15, 100%, 50%, 0.1);
		border: 1px solid hsl(15, 100%, 50%);
	}

	.size {
		position: absolute;
		right: -1px;
		bottom: -1.4em;
		line-height: 1;
		background: hsl(15, 100%, 50%);
		color: white;
		padding: 0.2em 0.5em;
		white-space: pre;
	}
</style>
`,solution:""},"svelte-tutorial/adv-advanced-bindings/bind-this":{starter:`<script>
	import { paint } from './gradient.js';

	$effect(() => {
		const context = canvas.getContext('2d');

		let frame = requestAnimationFrame(function loop(t) {
			frame = requestAnimationFrame(loop);
			paint(context, t);
		});

		return () => {
			cancelAnimationFrame(frame);
		};
	});
<\/script>

<canvas></canvas>

<style>
	canvas {
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		background-color: #666;
		mask: url(./svelte-logo-mask.svg) 50% 50% no-repeat;
		mask-size: 60vmin;
		-webkit-mask: url(./svelte-logo-mask.svg) 50% 50% no-repeat;
		-webkit-mask-size: 60vmin;
	}
</style>
`,solution:""},"svelte-tutorial/adv-advanced-bindings/component-bindings":{starter:`<script>
	import Keypad from './Keypad.svelte';

	let pin = $state('');

	let view = $derived(pin
		? pin.replace(/\\d(?!$)/g, '•')
		: 'enter your pin');

	function onsubmit() {
		alert(\`submitted \${pin}\`);
	}
<\/script>

<h1 style="opacity: {pin ? 1 : 0.4}">
	{view}
</h1>

<Keypad {onsubmit} />
`,solution:""},"svelte-tutorial/adv-advanced-bindings/component-this":{starter:`<script>
	import Canvas from './Canvas.svelte';
	import { trapFocus } from './attachments.svelte.js';

	const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet', 'white', 'black'];

	let selected = $state(colors[0]);
	let size = $state(10);
	let showMenu = $state(true);
<\/script>

<div class="container">
	<Canvas color={selected} size={size} />

	{#if showMenu}
		<div
			role="presentation"
			class="modal-background"
			onclick={(event) => {
				if (event.target === event.currentTarget) {
					showMenu = false;
				}
			}}
			onkeydown={(e) => {
				if (e.key === 'Escape') {
					showMenu = false;
				}
			}}
		>
			<div class="menu" {@attach trapFocus}>
				<div class="colors">
					{#each colors as color}
						<button
							class="color"
							aria-label={color}
							aria-current={selected === color}
							style="--color: {color}"
							onclick={() => {
								selected = color;
							}}
						></button>
					{/each}
				</div>

				<label>
					small
					<input type="range" bind:value={size} min="1" max="50" />
					large
				</label>
			</div>
		</div>
	{/if}

	<div class="controls">
		<button class="show-menu" onclick={() => showMenu = !showMenu}>
			{showMenu ? 'close' : 'menu'}
		</button>
	</div>
</div>

<style>
	.container {
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
	}

	.controls {
		position: absolute;
		left: 0;
		top: 0;
		padding: 1em;
	}

	.show-menu {
		width: 5em;
	}

	.modal-background {
		position: fixed;
		display: flex;
		justify-content: center;
		align-items: center;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		backdrop-filter: blur(20px);
	}

	.menu {
		position: relative;
		background: var(--bg-2);
		width: calc(100% - 2em);
		max-width: 28em;
		padding: 1em 1em 0.5em 1em;
		border-radius: 1em;
		box-sizing: border-box;
		user-select: none;
	}

	.colors {
		display: grid;
		align-items: center;
		grid-template-columns: repeat(9, 1fr);
		grid-gap: 0.5em;
	}

	.color {
		aspect-ratio: 1;
		border-radius: 50%;
		background: var(--color, #fff);
		transform: none;
		filter: drop-shadow(2px 2px 3px rgba(0,0,0,0.2));
		transition: all 0.1s;
	}

	.color[aria-current="true"] {
		transform: translate(1px, 1px);
		filter: none;
		box-shadow: inset 3px 3px 4px rgba(0,0,0,0.2);
	}

	.menu label {
		display: flex;
		width: 100%;
		margin: 1em 0 0 0;
	}

	.menu input {
		flex: 1;
	}
</style>
`,solution:""},"svelte-tutorial/adv-advanced-transitions/animations":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/adv-special-elements/svelte-window-bindings":{starter:`<script>
	let y = $state(0);
<\/script>

<svelte:window />

<span>depth: {Math.round(y)}px</span>

<style>
	:global(body) {
		height: 400vw;
		background: url(./deepsea.webp);
		background-size: cover;
	}

	span {
		position: fixed;
		font-size: 2em;
		color: white;
		font-variant: tabular-nums;
	}
</style>
`,solution:""},"svelte-tutorial/adv-special-elements/svelte-document":{starter:`<script>
	let selection = $state('');

	const onselectionchange = (e) => {
		selection = document.getSelection().toString();
	};
<\/script>

<svelte:document />

<h1>Select this text to fire events</h1>
<p>Selection: {selection}</p>
`,solution:""},"svelte-tutorial/adv-special-elements/svelte-body":{starter:`<script>
	import kitten from './kitten.png';

	let hereKitty = $state(false);
<\/script>

<svelte:body />

<!-- creative commons BY-NC http://www.pngall.com/kitten-png/download/7247 -->
<img
	class={{ curious: hereKitty }}
	alt="Kitten wants to know what's going on"
	src={kitten}
/>

<style>
	img {
		position: absolute;
		left: 0;
		bottom: -60px;
		transform: translate(-80%, 0) rotate(-15deg);
		transform-origin: 100% 100%;
		transition: transform 0.4s;
	}

	.curious {
		transform: translate(-15%, 0) rotate(0deg);
	}

	:global(body) {
		overflow: hidden;
	}
</style>
`,solution:""},"svelte-tutorial/adv-special-elements/svelte-head":{starter:`<script>
	const themes = ['margaritaville', 'retrowave', 'spaaaaace', 'halloween'];
	let selected = $state(themes[0]);
<\/script>

<h1>Welcome to my site!</h1>

<select bind:value={selected}>
	<option disabled>choose a theme</option>

	{#each themes as theme}
		<option>{theme}</option>
	{/each}
</select>
`,solution:""},"svelte-tutorial/adv-special-elements/svelte-element":{starter:`<script>
	const options = ['h1', 'h2', 'h3', 'p', 'marquee'];
	let selected = $state(options[0]);
<\/script>

<select bind:value={selected}>
	{#each options as option}
		<option value={option}>{option}</option>
	{/each}
</select>

{#if selected === 'h1'}
	<h1>I'm a <code>&lt;h1&gt;</code> element</h1>
{:else}
	<p>TODO others</p>
{/if}
`,solution:""},"svelte-tutorial/adv-special-elements/svelte-boundary":{starter:`<script>
	import FlakyComponent from './FlakyComponent.svelte';
<\/script>

<FlakyComponent />
`,solution:""},"svelte-tutorial/adv-script-module/module-exports":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"svelte-tutorial/adv-xx-currently-unused/svelte-self":{starter:`<script>
	import Folder from './Folder.svelte';
	import { files } from './data.js';
<\/script>

<Folder name="Home" {files} expanded />
`,solution:""},"sveltekit-tutorial/routing/layouts":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/routing/params":{starter:`<p>home</p>
`,solution:""},"sveltekit-tutorial/loading-data/layout-data":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/headers-and-cookies/cookies":{starter:`<script>
	let { data } = $props();
<\/script>

<h1>Hello {data.visited ? 'friend' : 'stranger'}!</h1>`,solution:""},"sveltekit-tutorial/forms/named-form-actions":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/forms/form-validation":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/forms/progressive-enhancement":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/forms/customizing-enhance":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/api-routes/post-handlers":{starter:`<script>
	let { data } = $props();
<\/script>

<div class="centered">
	<h1>todos</h1>

	<label>
		add a todo:
		<input
			type="text"
			autocomplete="off"
			onkeydown={async (e) => {
				if (e.key !== 'Enter') return;

				const input = e.currentTarget;
				const description = input.value;
				
				// TODO handle submit

				input.value = '';
			}}
		/>
	</label>

	<ul class="todos">
		{#each data.todos as todo (todo.id)}
			<li>
				<label>
					<input
						type="checkbox"
						checked={todo.done}
						onchange={async (e) => {
							const done = e.currentTarget.checked;

							// TODO handle change
						}}
					/>
					<span>{todo.description}</span>
					<button
						aria-label="Mark as complete"
						onclick={async (e) => {
							// TODO handle delete
						}}
					></button>
				</label>
			</li>
		{/each}
	</ul>
</div>

<style>
	.centered {
		max-width: 20em;
		margin: 0 auto;
	}

	label {
		display: flex;
		width: 100%;
	}

	input[type="text"] {
		flex: 1;
	}

	span {
		flex: 1;
	}

	button {
		border: none;
		background: url(./remove.svg) no-repeat 50% 50%;
		background-size: 1rem 1rem;
		cursor: pointer;
		height: 100%;
		aspect-ratio: 1;
		opacity: 0.5;
		transition: opacity 0.2s;
	}

	button:hover {
		opacity: 1;
	}
</style>
	`,solution:""},"sveltekit-tutorial/api-routes/other-handlers":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/app-state/navigating-state":{starter:`<h1>home</h1>
<p>this is the home page.</p>
`,solution:""},"sveltekit-tutorial/app-state/updated-state":{starter:`<h1>home</h1>
<p>this is the home page.</p>
`,solution:""},"sveltekit-tutorial/errors-and-redirects/error-pages":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/errors-and-redirects/fallback-errors":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/errors-and-redirects/custom-error-messages":{starter:`<p>Welcome</p>
`,solution:""},"sveltekit-tutorial/errors-and-redirects/redirects":{starter:`<p>home</p>
`,solution:""},"sveltekit-tutorial/adv-hooks/event":{starter:`<script>
	let { data } = $props();
<\/script>

<h1>{data.message}</h1>`,solution:""},"sveltekit-tutorial/adv-hooks/handlefetch":{starter:`<script>
	let { data } = $props();
<\/script>

<h1>{data.message}</h1>`,solution:""},"sveltekit-tutorial/adv-hooks/handleerror":{starter:"<h1>home</h1>",solution:""},"sveltekit-tutorial/adv-page-options/ssr":{starter:`<h1>{window.innerWidth}x{window.innerHeight}</h1>
`,solution:""},"sveltekit-tutorial/adv-page-options/csr":{starter:`<script>
	import { browser } from '$app/env';

	let count = $state(0);

	function increment() {
		count += 1;
	}
<\/script>

<h1>Rendered {browser ? 'in the browser' : 'on the server'}</h1>

<button onclick={increment}>
	Clicks: {count}
</button>
`,solution:""},"sveltekit-tutorial/adv-page-options/prerender":{starter:`<h1>Prerendering</h1>
`,solution:""},"sveltekit-tutorial/adv-page-options/trailingslash":{starter:`<h1>trailingSlash</h1>
`,solution:""},"sveltekit-tutorial/adv-link-options/reload":{starter:`<h1>home</h1>
<p>this is the home page.</p>
`,solution:""},"sveltekit-tutorial/adv-advanced-routing/rest-params":{starter:"__delete",solution:""},"sveltekit-tutorial/adv-advanced-routing/param-matchers":{starter:`<h1>color picker</h1>
`,solution:""},"sveltekit-tutorial/adv-advanced-routing/route-groups":{starter:`<h1>home</h1>

<p>this is the home page.</p>
`,solution:""},"sveltekit-tutorial/adv-advanced-routing/breaking-out-of-layouts":{starter:`<h1>home</h1>
`,solution:""},"sveltekit-tutorial/adv-advanced-loading/using-both-load-functions":{starter:`<script>
	let { data } = $props();
<\/script>

<data.component message={data.message} />
`,solution:""},"sveltekit-tutorial/adv-advanced-loading/await-parent":{starter:`<p>if a = 1 and b = a + 1, what is a + b?</p>
<a href="/sum">show answer</a>
`,solution:""},"sveltekit-tutorial/adv-advanced-loading/invalidation":{starter:`<script>
	let { data } = $props();
<\/script>

<h1>
	{new Intl.DateTimeFormat([], {
		timeStyle: 'full',
		timeZone: data.timezone
	}).format(new Date(data.now))}
</h1>
`,solution:""},"sveltekit-tutorial/adv-advanced-loading/custom-dependencies":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/adv-advanced-loading/refresh-all":{starter:`<h1>مرحبًا من Svelte</h1>
<p>عدّلني وشاهد النتيجة مباشرة.</p>
`,solution:""},"sveltekit-tutorial/adv-environment-variables/env-public":{starter:`<script>
	const THEME_BACKGROUND = 'white';
	const THEME_FOREGROUND = 'black';
<\/script>

<main
	style:background={THEME_BACKGROUND}
	style:color={THEME_FOREGROUND}
>
	{THEME_FOREGROUND} on {THEME_BACKGROUND}
</main>

<style>
	main {
		position: fixed;
		display: flex;
		align-items: center;
		justify-content: center;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		font-size: 10vmin;
	}
</style>
`,solution:""},"svelte-tutorial/introduction/index":{starter:`<h1>Welcome!</h1>
`,solution:""},"svelte-tutorial/reactivity/index":{starter:`<script>
	let count = 0;

	function increment() {
		// TODO implement
	}
<\/script>

<button onclick={increment}>
	Clicked {count}
	{count === 1 ? 'time' : 'times'}
</button>
`,solution:""},"svelte-tutorial/props/index":{starter:`<script>
	import Nested from './Nested.svelte';
<\/script>

<Nested answer={42} />
`,solution:""},"svelte-tutorial/logic/index":{starter:`<script>
	let count = $state(0);

	function increment() {
		count += 1;
	}
<\/script>

<button onclick={increment}>
	Clicked {count}
	{count === 1 ? 'time' : 'times'}
</button>
`,solution:""},"svelte-tutorial/events/index":{starter:`<script>
	let m = $state({ x: 0, y: 0 });

	function onpointermove(event) {
		m.x = event.clientX;
		m.y = event.clientY;
	}
<\/script>

<div role="presentation">
	The pointer is at {Math.round(m.x)} x {Math.round(m.y)}
</div>

<style>
	div {
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		padding: 1rem;
	}
</style>
`,solution:""},"svelte-tutorial/bindings/index":{starter:`<script>
	let name = $state('world');
<\/script>

<input value={name} />

<h1>Hello {name}!</h1>
`,solution:""},"svelte-tutorial/classes-and-styles/index":{starter:`<script>
	let flipped = $state(false);
<\/script>

<div class="container">
	Flip the card
	<button
		class="card"
		onclick={() => flipped = !flipped}
	>
		<div class="front">
			<span class="symbol">♠</span>
		</div>
		<div class="back">
			<div class="pattern"></div>
		</div>
	</button>
</div>

<style>
	.container {
		display: flex;
		flex-direction: column;
		gap: 1em;
		height: 100%;
		align-items: center;
		justify-content: center;
		perspective: 100vh;
	}

	.card {
		position: relative;
		aspect-ratio: 2.5 / 3.5;
		font-size: min(1vh, 0.25rem);
		height: 80em;
		background: var(--bg-1);
		border-radius: 2em;
		transform: rotateY(180deg);
		transition: transform 0.4s;
		transform-style: preserve-3d;
		padding: 0;
		user-select: none;
		cursor: pointer;
	}

	.card.flipped {
		transform: rotateY(0);
	}

	.front, .back {
		display: flex;
		align-items: center;
		justify-content: center;
		position: absolute;
		width: 100%;
		height: 100%;
		left: 0;
		top: 0;
		backface-visibility: hidden;
		border-radius: 2em;
		border: 1px solid var(--fg-2);
		box-sizing: border-box;
		padding: 2em;
	}

	.front {
		background: url(./svelte-logo.svg) no-repeat 5em 5em, url(./svelte-logo.svg) no-repeat calc(100% - 5em) calc(100% - 5em);
		background-size: 8em 8em, 8em 8em;
	}

	.back {
		transform: rotateY(180deg);
	}

	.symbol {
		font-size: 30em;
		color: black;
	}

	.pattern {
		width: 100%;
		height: 100%;
		background-color: var(--bg-2);
		/* pattern from https://projects.verou.me/css3patterns/#marrakesh */
		background-image:
		radial-gradient(var(--bg-3) 0.9em, transparent 1em),
		repeating-radial-gradient(var(--bg-3) 0, var(--bg-3) 0.4em, transparent 0.5em, transparent 2em, var(--bg-3) 2.1em, var(--bg-3) 2.5em, transparent 2.6em, transparent 5em);
		background-size: 3em 3em, 9em 9em;
		background-position: 0 0;
		border-radius: 1em;
	}
</style>
`,solution:""},"svelte-tutorial/attachments/index":{starter:`<script>
	import Canvas from './Canvas.svelte';

	const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet', 'white', 'black'];

	let selected = $state(colors[0]);
	let size = $state(10);
	let showMenu = $state(true);
<\/script>

<div class="container">
	<Canvas color={selected} size={size} />

	{#if showMenu}
		<div
			role="presentation"
			class="modal-background"
			onclick={(event) => {
				if (event.target === event.currentTarget) {
					showMenu = false;
				}
			}}
			onkeydown={(e) => {
				if (e.key === 'Escape') {
					showMenu = false;
				}
			}}
		>
			<div class="menu">
				<div class="colors">
					{#each colors as color}
						<button
							class="color"
							aria-label={color}
							aria-current={selected === color}
							style="--color: {color}"
							onclick={() => {
								selected = color;
							}}
						></button>
					{/each}
				</div>

				<label>
					small
					<input type="range" bind:value={size} min="1" max="50" />
					large
				</label>
			</div>
		</div>
	{/if}

	<div class="controls">
		<button class="show-menu" onclick={() => showMenu = !showMenu}>
			{showMenu ? 'close' : 'menu'}
		</button>
	</div>
</div>

<style>
	.container {
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
	}

	.controls {
		position: absolute;
		left: 0;
		top: 0;
		padding: 1em;
	}

	.show-menu {
		width: 5em;
	}

	.modal-background {
		position: fixed;
		display: flex;
		justify-content: center;
		align-items: center;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		backdrop-filter: blur(20px);
	}

	.menu {
		position: relative;
		background: var(--bg-2);
		width: calc(100% - 2em);
		max-width: 28em;
		padding: 1em 1em 0.5em 1em;
		border-radius: 1em;
		box-sizing: border-box;
		user-select: none;
	}

	.colors {
		display: grid;
		align-items: center;
		grid-template-columns: repeat(9, 1fr);
		grid-gap: 0.5em;
	}

	.color {
		aspect-ratio: 1;
		border-radius: 50%;
		background: var(--color, #fff);
		transform: none;
		filter: drop-shadow(2px 2px 3px rgba(0,0,0,0.2));
		transition: all 0.1s;
	}

	.color[aria-current="true"] {
		transform: translate(1px, 1px);
		filter: none;
		box-shadow: inset 3px 3px 4px rgba(0,0,0,0.2);
	}

	.menu label {
		display: flex;
		width: 100%;
		margin: 1em 0 0 0;
	}

	.menu input {
		flex: 1;
	}
</style>
`,solution:""},"svelte-tutorial/transitions/index":{starter:`<script>
	let visible = $state(true);
<\/script>

<label>
	<input type="checkbox" bind:checked={visible} />
	visible
</label>

{#if visible}
	<p>
		Fades in and out
	</p>
{/if}
`,solution:""},"svelte-tutorial/adv-advanced-reactivity/index":{starter:`<script>
	import { scale } from './utils.js';
	import { poll } from './data.js';

	let data = poll();

	let w = $state(1);
	let h = $state(1);

	const min = $derived(Math.min(...data) - 5);
	const max = $derived(Math.max(...data) + 5);
	const x = $derived(scale([0, data.length], [0, w]));
	const y = $derived(scale([min, max], [h, 0]));

	const ticks = $derived.by(() => {
		const result = [];
		let n = 10 * Math.ceil(min / 10);
		while (n < max) {
			result.push(n);
			n += 10;
		}
		return result;
	});

	$effect(() => {
		const interval = setInterval(() => {
			data = poll();
		}, 200);

		return () => {
			clearInterval(interval);
		};
	});
<\/script>

<div class="outer">
	<svg width={w} height={h} bind:clientWidth={w} bind:clientHeight={h}>
		<line y1={h} y2={h} x2={w} />

		{#each ticks as tick}
			<g class="tick" transform="translate(0,{y(tick)})">
				<line x2={w} />
				<text x={-5}>{tick}</text>
			</g>
		{/each}

		<polyline points={data.map((d, i) => [x(i), y(d)]).join(' ')} />

		<text x={10} y={10} font-size={36}>$SVLT</text>
	</svg>
</div>

<style>
	.outer {
		width: 100%;
		height: 100%;
		padding: 2em;
		box-sizing: border-box;
	}

	svg {
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	polyline {
		fill: none;
		stroke: #ff3e00;
		stroke-width: 2;
		stroke-linejoin: round;
		stroke-linecap: round;
	}

	line {
		stroke: #aaa;
	}

	text {
		fill: currentColor;
	}

	.tick {
		stroke-dasharray: 2 2;

		text {
			text-anchor: end;
			dominant-baseline: middle;
		}
	}
</style>
`,solution:""},"svelte-tutorial/adv-snippets/index":{starter:`<script>
	let emoji = '🙈';
	let description = 'see no evil';
<\/script>

<table>
	<thead>
		<tr>
			<th>emoji</th>
			<th>description</th>
			<th>unicode escape sequence</th>
			<th>html entity</th>
		</tr>
	</thead>

	<tbody>
		<tr>
			<td>{emoji}</td>
			<td>{description}</td>
			<td>\\u{emoji.charCodeAt(0).toString(16)}\\u{emoji.charCodeAt(1).toString(16)}</td>
			<td>&amp#{emoji.codePointAt(0)}</td>
		</tr>
	</tbody>
</table>

<style>
	th, td {
		padding: 0.5em;
	}

	td:nth-child(3),
	td:nth-child(4) {
		font-family: monospace;
	}
</style>
`,solution:""},"svelte-tutorial/adv-motion/index":{starter:`<script>
	let progress = $state(0);
<\/script>

<progress value={progress}></progress>

<button onclick={() => (progress = 0)}>
	0%
</button>

<button onclick={() => (progress = 0.25)}>
	25%
</button>

<button onclick={() => (progress = 0.5)}>
	50%
</button>

<button onclick={() => (progress = 0.75)}>
	75%
</button>

<button onclick={() => (progress = 1)}>
	100%
</button>

<style>
	progress {
		display: block;
		width: 100%;
	}
</style>
`,solution:""},"svelte-tutorial/adv-advanced-bindings/index":{starter:`<script>
	let html = $state('<p>Write some text!</p>');
<\/script>

<div contenteditable></div>

<pre>{html}</pre>

<style>
	[contenteditable] {
		padding: 0.5em;
		border: 1px solid #eee;
		border-radius: 4px;
	}
</style>
`,solution:""},"svelte-tutorial/adv-advanced-transitions/index":{starter:`<script>
	import TodoList from './TodoList.svelte';

	const todos = $state([
		{ id: 1, done: false, description: 'write some docs' },
		{ id: 2, done: false, description: 'start writing blog post' },
		{ id: 3, done: true, description: 'buy some milk' },
		{ id: 4, done: false, description: 'mow the lawn' },
		{ id: 5, done: false, description: 'feed the turtle' },
		{ id: 6, done: false, description: 'fix some bugs' }
	]);

	let uid = todos.length + 1;

	function remove(todo) {
		const index = todos.indexOf(todo);
		todos.splice(index, 1);
	}
<\/script>

<div class="board">
	<input
		placeholder="what needs to be done?"
		onkeydown={(e) => {
			if (e.key !== 'Enter') return;

			todos.push({
				id: uid++,
				done: false,
				description: e.currentTarget.value
			});

			e.currentTarget.value = '';
		}}
	/>

	<div class="todo">
		<h2>todo</h2>
		<TodoList todos={todos.filter((t) => !t.done)} {remove} />
	</div>

	<div class="done">
		<h2>done</h2>
		<TodoList todos={todos.filter((t) => t.done)} {remove} />
	</div>
</div>

<style>
	.board {
		display: grid;
		grid-template-columns: 1fr 1fr;
		grid-column-gap: 1em;
		max-width: 36em;
		margin: 0 auto;
	}

	.board > input {
		font-size: 1.4em;
		grid-column: 1/3;
		padding: 0.5em;
		margin: 0 0 1rem 0;
	}

	h2 {
		font-size: 2em;
		font-weight: 200;
	}
</style>
`,solution:""},"svelte-tutorial/adv-context/index":{starter:`<script>
	import Canvas from './Canvas.svelte';
	import Square from './Square.svelte';

	// we use a seeded random number generator to get consistent jitter
	let seed = 1;

	function random() {
		seed *= 16807;
		seed %= 2147483647;
		return (seed - 1) / 2147483646;
	}

	function jitter(amount) {
		return amount * (random() - 0.5);
	}
<\/script>

<div class="container">
	<Canvas width={800} height={1200}>
		{#each Array(12) as _, c}
			{#each Array(22) as _, r}
				<Square
					x={180 + c * 40}
					y={180 + r * 40}
					size={40}
				/>
			{/each}
		{/each}
	</Canvas>
</div>

<style>
	.container {
		height: 100%;
		aspect-ratio: 2 / 3;
		margin: 0 auto;
		background: rgb(224, 219, 213);
		filter: drop-shadow(0.5em 0.5em 1em rgba(0, 0, 0, 0.1));
	}
</style>`,solution:""},"svelte-tutorial/adv-special-elements/index":{starter:`<script>
	let key = $state();
	let keyCode = $state();

	function onkeydown(event) {
		key = event.key;
		keyCode = event.keyCode;
	}
<\/script>

<svelte:window />

<div style="text-align: center">
	{#if key}
		<kbd>{key === ' ' ? 'Space' : key}</kbd>
		<p>{keyCode}</p>
	{:else}
		<p>Focus this window and press any key</p>
	{/if}
</div>

<style>
	div {
		display: flex;
		height: 100%;
		align-items: center;
		justify-content: center;
		flex-direction: column;
	}

	kbd {
		border-radius: 4px;
		font-size: 6em;
		padding: 0.2em 0.5em;
		background-color: #eeeeee;
		border-top: 5px solid #f9f9f9;
		border-left: 5px solid #f9f9f9;
		border-right: 5px solid #aaaaaa;
		border-bottom: 5px solid #aaaaaa;
		color: #555;
	}
</style>
`,solution:""},"svelte-tutorial/adv-script-module/index":{starter:`<script>
	import AudioPlayer from './AudioPlayer.svelte';
	import { tracks } from './tracks.js';
<\/script>

<div class="centered">
	{#each tracks as track}
		<AudioPlayer {...track} />
	{/each}
</div>

<style>
	.centered {
		display: flex;
		flex-direction: column;
		height: 100%;
		justify-content: center;
		gap: 0.5em;
		max-width: 40em;
		margin: 0 auto;
	}
</style>
`,solution:""},"svelte-tutorial/adv-next-steps/index":{starter:`<script>
	let characters = ['🥳', '🎉', '✨'];

	let confetti = $state(new Array(100)
		.fill()
		.map((_, i) => {
			return {
				character:
					characters[i % characters.length],
				x: Math.random() * 100,
				y: -20 - Math.random() * 100,
				r: 0.1 + Math.random() * 1
			};
		})
		.sort((a, b) => a.r - b.r));

	$effect(() => {
		let frame = requestAnimationFrame(function loop() {
			frame = requestAnimationFrame(loop);

			for (const confetto of confetti) {
				confetto.y += 0.3 * confetto.r;
				if (confetto.y > 120) confetto.y = -20;
			}
		});

		return () => {
			cancelAnimationFrame(frame);
		}
	});
<\/script>

{#each confetti as c}
	<span
		style:left="{c.x}%"
		style:top="{c.y}%"
		style:scale={c.r}
	>
		{c.character}
	</span>
{/each}

<style>
	span {
		position: absolute;
		font-size: 5vw;
		user-select: none;
	}

	:global(body) {
		overflow: hidden;
	}
</style>
`,solution:""},"svelte-tutorial/adv-xx-currently-unused/index":{starter:`<script>
	let user = $state({
		firstname: 'Ada',
		lastname: 'Lovelace'
	});
<\/script>

<label>
	<input bind:value={user.firstname} />
	first name
</label>

<label>
	<input bind:value={user.lastname} />
	last name
</label>

{(console.log(user), '')}

<h1>Hello {user.firstname}!</h1>
`,solution:""},"sveltekit-tutorial/concepts/index":{starter:`<h1>Welcome to SvelteKit</h1>
`,solution:""},"sveltekit-tutorial/routing/index":{starter:`<nav>
	<a href="/">home</a>
	<a href="/about">about</a>
</nav>

<h1>home</h1>
<p>this is the home page.</p>
`,solution:""},"sveltekit-tutorial/loading-data/index":{starter:`<p>home</p>
`,solution:""},"sveltekit-tutorial/headers-and-cookies/index":{starter:"<h1>hello world</h1>",solution:""},"sveltekit-tutorial/shared-modules/index":{starter:`<script>
	import { message } from '../lib/message.js';
<\/script>

<h1>home</h1>
<p>{message}</p>`,solution:""},"sveltekit-tutorial/forms/index":{starter:`<script>
	let { data } = $props();
<\/script>

<div class="centered">
	<h1>todos</h1>

	<ul class="todos">
		{#each data.todos as todo (todo.id)}
			<li>
				{todo.description}
			</li>
		{/each}
	</ul>
</div>

<style>
	.centered {
		max-width: 20em;
		margin: 0 auto;
	}

	label {
		width: 100%;
	}

	input {
		flex: 1;
	}

	span {
		flex: 1;
	}

	button {
		border: none;
		background: url(./remove.svg) no-repeat 50% 50%;
		background-size: 1rem 1rem;
		cursor: pointer;
		height: 100%;
		aspect-ratio: 1;
		opacity: 0.5;
		transition: opacity 0.2s;
	}

	button:hover {
		opacity: 1;
	}

	.saving {
		opacity: 0.5;
	}
</style>
`,solution:""},"sveltekit-tutorial/api-routes/index":{starter:`<script>
	/** @type {number} */
	let number = $state();

	async function roll() {
		const response = await fetch('/roll');
		number = await response.json();
	}
<\/script>

<button onclick={roll}>Roll the dice</button>

{#if number !== undefined}
	<p>You rolled a {number}</p>
{/if}
`,solution:""},"sveltekit-tutorial/app-state/index":{starter:`<h1>home</h1>
<p>this is the home page.</p>
`,solution:""},"sveltekit-tutorial/errors-and-redirects/index":{starter:`<h1>home</h1>
`,solution:""},"sveltekit-tutorial/adv-hooks/index":{starter:`<h1>hello world</h1>
<a href="/ping">ping</a>`,solution:""},"sveltekit-tutorial/adv-page-options/index":{starter:`<h2>Page options</h2>
`,solution:""},"sveltekit-tutorial/adv-link-options/index":{starter:"<h1>home</h1>",solution:""},"sveltekit-tutorial/adv-advanced-routing/index":{starter:`<h1>hello!</h1>
`,solution:""},"sveltekit-tutorial/adv-advanced-loading/index":{starter:"<h1>pick a colour</h1>",solution:""},"sveltekit-tutorial/adv-environment-variables/index":{starter:`<script>
	let { form } = $props();
<\/script>

<form method="POST">
	<label>
		enter the passphrase
		<input name="passphrase" autocomplete="off" />
	</label>
</form>

{#if form?.incorrect}
	<p class="error">wrong passphrase!</p>
{/if}

<style>
	.error {
		color: red;
	}
</style>
`,solution:""},"sveltekit-tutorial/adv-conclusion/index":{starter:`<span>the end</span>

<style>
	span {
		width: 100%;
		height: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 4em;
	}
</style>`,solution:""}};var Zt=x('<meta name="description"/>'),Qt=x('<a class="reader-tool">السابق</a>'),eo=x('<a class="reader-tool">التالي</a>'),no=x("<li><a> </a></li>"),to=x("<h3> </h3> <ul></ul>",1),oo=x('<li dir="auto"><a> </a></li>'),so=x('<nav class="toc-inline" aria-label="في هذا القسم"><p>في هذا القسم</p> <ul></ul></nav>'),Dn=x('<details class="original-accordion svelte-1s55fxa"><summary class="svelte-1s55fxa">النص الأصلي بالإنجليزية</summary> <div class="original-content svelte-1s55fxa" lang="en" dir="ltr"></div></details>'),io=x('<div class="lesson-text reader-content svelte-1s55fxa" aria-label="محتوى الدرس"><!> <!> <!></div>'),ao=x('<div class="lesson-split svelte-1s55fxa"><!> <button type="button" role="slider" tabindex="0" aria-label="تغيير عرض المحرر" aria-orientation="horizontal" aria-controls="lesson-code-pane" aria-valuemin="20" aria-valuemax="80" title="اسحب لتغيير العرض، أو استخدم السهمين"><span aria-hidden="true">⋮</span></button> <div id="lesson-code-pane" class="lesson-code svelte-1s55fxa"><!></div></div>'),ro=x('<div class="reader-content"><!> <!> <!></div>'),co=x('<div class="aq-embed"></div>'),_n=x('<p class="svelte-1s55fxa"><a target="_blank" rel="noopener noreferrer"> </a></p>'),lo=x('<a><span class="prev-next__label">السابق</span> <span class="prev-next__title"><bdi> </bdi></span></a>'),uo=x('<a><span class="prev-next__label">العودة</span> <span class="prev-next__title">فهرس الكتاب</span></a>'),po=x('<a><span class="prev-next__label">التالي</span> <span class="prev-next__title"><bdi> </bdi></span></a>'),ko=x('<div class="reader-bar"><div class="container reader-bar__inner"><a class="reader-bar__book"> </a> <span class="reader-bar__chapter"> </span> <button aria-controls="tour-reader-toc">فهرس الكتاب</button> <span class="reader-bar__spacer"></span> <span class="reader-tool reader-tool__count" dir="ltr"> </span> <button><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-4-5 4z"></path></svg> </button> <!> <!></div> <div class="reader-progress"></div></div> <div><aside id="tour-reader-toc" aria-label="فهرس الكتاب"><button>إغلاق الفهرس</button> <p class="reader-aside__title">فهرس الكتاب</p> <!></aside> <article><h1 dir="auto"> </h1> <!> <!> <!> <!> <section class="attribution svelte-1s55fxa" data-attribution="" aria-label="الإسناد والترخيص"><p class="svelte-1s55fxa"> </p> <!> <p class="svelte-1s55fxa">ترجمة عربية غير رسمية وغير تجارية.</p> <!> <!></section> <div class="prev-next"><!> <!></div></article></div>',1);function No(p,i){gn(i,!0);const s=K(()=>i.data.book),n=K(()=>i.data.chapter),c=K(()=>i.data.section),r=K(()=>i.data.content),k=K(()=>i.data.prev),m=K(()=>i.data.next);let h=N(""),v=N(0),u=N(mn([])),j=N(50),T=N(!1),O=N(void 0),E=N(!1);const Q=K(()=>{var t;return((t=e(r))==null?void 0:t.headings)||[]}),J=K(()=>{var t;return((t=e(r))==null?void 0:t.examples)||[]}),G=K(()=>e(s).id==="go-tour"),fe=K(()=>{var o;const t=(o=_t.quizzes)==null?void 0:o[`/book/${e(s).id}/${e(n).key}/${e(c).slug}/`];return t?zt(`/quiz/${t}`):null}),ze=K(()=>e(G)&&e(J).length>0),oe=K(()=>Jt[`${e(s).id}/${e(n).key}/${e(c).slug}`]||null),se=K(()=>{var t;return((t=gt.videos)==null?void 0:t[`/book/${e(s).id}/${e(n).key}/${e(c).slug}/`])??null}),ce=K(()=>e(s).chapters.findIndex(t=>t.key===e(n).key)+1),qe=K(()=>`${e(s).id}:${e(n).key}:${e(c).slug}`),xe=K(()=>e(u).includes(e(qe))),C=K(()=>e(s).id==="go-tour"?`https://go.dev/tour/${e(n).key}/${e(c).slug==="index"?1:Number(e(c).slug.replace(/^p/,""))}`:""),W=t=>{t&&yt(ye(e(s).id,t.chapter,t.slug))};Ve(()=>{if(!e(Q).length)return;const t=e(Q).map(z=>document.getElementById(z.id)).filter(z=>z!==null),o=()=>{var f;let z=((f=t[0])==null?void 0:f.id)||"";for(const D of t)D.getBoundingClientRect().top<=150&&(z=D.id);a(h,z,!0)};return o(),window.addEventListener("scroll",o,{passive:!0}),()=>window.removeEventListener("scroll",o)}),Ve(()=>{const t=()=>{const o=document.documentElement.scrollHeight-window.innerHeight;a(v,o>0?Math.min(1,window.scrollY/o):0,!0)};return t(),window.addEventListener("scroll",t,{passive:!0}),()=>window.removeEventListener("scroll",t)}),Ve(()=>{ht({book:e(s).id,title:`${e(c).title} — ${e(s).title}`,chapter:e(n).key,slug:e(c).slug,path:ye(e(s).id,e(n).key,e(c).slug)}),!(typeof localStorage>"u")&&a(u,JSON.parse(localStorage.getItem("arabic-cs-library:bookmarks")||"[]"),!0)});const V=()=>{a(u,e(xe)?e(u).filter(t=>t!==e(qe)):[...e(u),e(qe)],!0);try{localStorage.setItem("arabic-cs-library:bookmarks",JSON.stringify(e(u)))}catch{return}};function Ee(t){if(!e(T)||!e(O))return;const o=e(O).getBoundingClientRect(),z=Number.parseFloat(getComputedStyle(e(O)).columnGap)||0,f=t.currentTarget.getBoundingClientRect().width,D=o.width-z*2-f;if(D<=0)return;const Y=(t.clientX-o.left-z-f/2)/D;a(j,Math.max(20,Math.min(80,Y*100)),!0)}function $e(t){if(t.key==="ArrowRight")a(j,Math.min(80,e(j)+2),!0);else if(t.key==="ArrowLeft")a(j,Math.max(20,e(j)-2),!0);else if(t.key==="Home")a(j,20);else if(t.key==="End")a(j,80);else return;t.preventDefault()}var Pe=ko();ln("keydown",dt,t=>{var o;t.key==="Escape"&&e(E)&&(a(E,!1),(o=document.querySelector(".contents-toggle"))==null||o.focus())}),mt("1s55fxa",t=>{var o=Zt();_(()=>I(o,"content",`${e(c).title} — ${e(n).title}`)),ut(()=>{pt.title=`${e(c).title??""} | ${e(s).title??""}`}),g(t,o)});var Te=me(Pe),De=q(Te),Re=q(De),Fe=F(Re,!0),Ge=l(Re,2),Xe=F(Ge),Ce=l(Ge,2);let d;var y=l(Ce,4),w=F(y),H=l(y,2);let P;var Z=l(q(H));b(H);var ge=l(H,2);{var le=t=>{var o=Qt();_(z=>I(o,"href",z),[()=>ye(e(s).id,e(k).chapter,e(k).slug)]),g(t,o)};A(ge,t=>{e(k)&&t(le)})}var U=l(ge,2);{var be=t=>{var o=eo();_(z=>I(o,"href",z),[()=>ye(e(s).id,e(m).chapter,e(m).slug)]),g(t,o)};A(U,t=>{e(m)&&t(be)})}b(De);var je=l(De,2);b(Te);var ve=l(Te,2);let Je;var we=q(ve);let Ze;var Ae=q(we);let Qe;var en=l(Ae,4);Be(en,17,()=>e(s).chapters,Le,(t,o)=>{var z=to(),f=me(z);let D;var Y=F(f,!0),ue=l(f,2);Be(ue,21,()=>e(o).sections,Le,(S,M)=>{var te=no(),pe=q(te);let rn;var jn=F(pe,!0);b(te),_(vn=>{I(pe,"href",vn),rn=ie(pe,1,"",null,rn,{active:e(M).slug===e(c).slug&&e(o).key===e(n).key}),R(jn,e(M).title)},[()=>ye(e(s).id,e(o).key,e(M).slug)]),L("click",pe,()=>a(E,!1)),g(S,te)}),b(ue),_(()=>{D=ie(f,1,"",null,D,{"active-chapter":e(o).key===e(n).key}),R(Y,e(o).title)}),g(t,z)}),b(we);var _e=l(we,2);let He;var Me=q(_e),nn=F(Me,!0),tn=l(Me,2);{var yn=t=>{bt(t,{get video(){return e(se)},get title(){return e(c).title}})};A(tn,t=>{e(se)&&t(yn)})}var on=l(tn,2);{var fn=t=>{var o=so(),z=l(q(o),2);Be(z,21,()=>e(Q),Le,(f,D)=>{var Y=oo(),ue=q(Y),S=F(ue,!0);b(Y),_(()=>{I(ue,"href",`#${e(D).id}`),R(S,e(D).text),Y.dir=Y.dir}),g(f,Y)}),b(z),b(o),g(t,o)};A(on,t=>{e(Q).length>2&&e(Q).length<=12&&t(fn)})}var $=l(on,2);{var B=t=>{var o=ao(),z=q(o);Ye(z,()=>`${e(n).key}/${e(c).slug}`,S=>{var M=io(),te=q(M);un(te,()=>{var ee;return dn((ee=e(r))==null?void 0:ee.html)||""});var pe=l(te,2);{var rn=ee=>{var X=kn(),ke=me(X);Ye(ke,()=>`${e(s).id}/${e(n).key}/${e(c).slug}`,Xn=>{Pn(Xn,{get starter(){return e(oe).starter},get solution(){return e(oe).solution},get sourceUrl(){return e(s).sourceUrl}})}),g(ee,X)};A(pe,ee=>{e(oe)&&ee(rn)})}var jn=l(pe,2);{var vn=ee=>{var X=Dn(),ke=l(q(X),2);un(ke,()=>dn(e(r).original),!0),b(ke),b(X),_(()=>ke.dir=ke.dir),g(ee,X)};A(jn,ee=>{var X;(X=e(r))!=null&&X.original&&ee(vn)})}b(M),Nn(M,ee=>{var X;return(X=On)==null?void 0:X(ee)}),ln("scroll",M,ee=>{const X=ee.currentTarget,ke=X.scrollHeight-X.clientHeight;a(v,ke>0?Math.min(1,X.scrollTop/ke):1,!0)}),g(S,M)});var f=l(z,2);let D;var Y=l(f,2),ue=q(Y);Ye(ue,()=>`${e(n).key}/${e(c).slug}`,S=>{{let M=K(()=>`${e(n).key}/${e(c).slug}`);Kt(S,{get examples(){return e(J)},get storageId(){return e(M)},get sourceUrl(){return e(C)},onPrevious:()=>W(e(k)),onNext:()=>W(e(m))})}}),b(Y),b(o),$n(o,S=>a(O,S),()=>e(O)),_(S=>{D=ie(f,1,"pane-divider svelte-1s55fxa",null,D,{dragging:e(T)}),I(f,"aria-valuenow",S)},[()=>Math.round(e(j))]),L("pointerdown",f,S=>{S.button===0&&(a(T,!0),S.currentTarget.setPointerCapture(S.pointerId),S.preventDefault())}),L("pointermove",f,Ee),L("pointerup",f,()=>a(T,!1)),ln("pointercancel",f,()=>a(T,!1)),ln("lostpointercapture",f,()=>a(T,!1)),L("keydown",f,$e),g(t,o)},ae=t=>{var o=ro(),z=q(o);un(z,()=>{var S;return dn((S=e(r))==null?void 0:S.html)||""});var f=l(z,2);{var D=S=>{var M=kn(),te=me(M);Ye(te,()=>`${e(s).id}/${e(n).key}/${e(c).slug}`,pe=>{Pn(pe,{get starter(){return e(oe).starter},get solution(){return e(oe).solution},get sourceUrl(){return e(s).sourceUrl}})}),g(S,M)};A(f,S=>{e(oe)&&S(D)})}var Y=l(f,2);{var ue=S=>{var M=Dn(),te=l(q(M),2);un(te,()=>dn(e(r).original),!0),b(te),b(M),_(()=>te.dir=te.dir),g(S,M)};A(Y,S=>{var M;e(G)&&((M=e(r))!=null&&M.original)&&S(ue)})}b(o),Nn(o,S=>{var M;return(M=On)==null?void 0:M(S)}),g(t,o)};A($,t=>{e(ze)?t(B):t(ae,-1)})}var Ie=l($,2);{var Se=t=>{var o=co();_(()=>I(o,"data-quiz",e(fe))),g(t,o)};A(Ie,t=>{e(fe)&&t(Se)})}var ne=l(Ie,2),he=q(ne),Ue=F(he),sn=l(he,2);{var qn=t=>{var o=_n(),z=q(o),f=F(z,!0);b(o),_(()=>{I(z,"href",e(s).licenseUrl),R(f,e(s).licenseUrl)}),g(t,o)};A(sn,t=>{e(s).licenseUrl&&t(qn)})}var de=l(sn,4);{var re=t=>{var o=_n(),z=q(o),f=F(z,!0);b(o),_(()=>{I(z,"href",e(r).source),R(f,e(r).source)}),g(t,o)};A(de,t=>{var o;(o=e(r))!=null&&o.source&&t(re)})}var an=l(de,2);{var xn=t=>{var o=_n(),z=q(o),f=F(z,!0);b(o),_(()=>{I(z,"href",e(s).sourceUrl),R(f,e(s).sourceUrl)}),g(t,o)};A(an,t=>{var o;e(s).sourceUrl&&e(s).sourceUrl!==((o=e(r))==null?void 0:o.source)&&t(xn)})}b(ne);var Tn=l(ne,2),Cn=q(Tn);{var Kn=t=>{var o=lo(),z=l(q(o),2),f=q(z),D=F(f,!0);b(z),b(o),_(Y=>{I(o,"href",Y),R(D,e(k).title)},[()=>ye(e(s).id,e(k).chapter,e(k).slug)]),g(t,o)},Wn=t=>{var o=uo();_(z=>I(o,"href",z),[()=>An(e(s).id)]),g(t,o)};A(Cn,t=>{e(k)?t(Kn):t(Wn,-1)})}var Yn=l(Cn,2);{var Vn=t=>{var o=po(),z=l(q(o),2),f=q(z),D=F(f,!0);b(z),b(o),_(Y=>{I(o,"href",Y),R(D,e(m).title)},[()=>ye(e(s).id,e(m).chapter,e(m).slug)]),g(t,o)};A(Yn,t=>{e(m)&&t(Vn)})}b(Tn),b(_e),b(ve),_(t=>{I(Re,"href",t),R(Fe,e(s).title),R(Xe,`› ${e(n).title??""}`),d=ie(Ce,1,"reader-tool contents-toggle svelte-1s55fxa",null,d,{"contents-toggle--tour":e(G)}),I(Ce,"aria-expanded",e(E)),I(y,"aria-label",`الفصل ${e(ce)} من ${e(s).chapters.length}`),R(w,`${e(ce)??""} / ${e(s).chapters.length??""}`),y.dir=y.dir,P=ie(H,1,"reader-tool",null,P,{"reader-tool--on":e(xe)}),R(Z,` ${e(xe)?"محفوظ":"احفظ"}`),Bn(je,`--progress:${e(v)}`),Je=ie(ve,1,"container reader-layout svelte-1s55fxa",null,Je,{"reader-layout--interactive":e(G)}),Bn(ve,e(ze)?`--text-track: ${100-e(j)}fr; --code-track: ${e(j)}fr`:void 0),Ze=ie(we,1,"reader-aside svelte-1s55fxa",null,Ze,{"reader-aside--open":e(E),"tour-flyout":e(G)}),I(we,"hidden",e(G)&&!e(E)),Qe=ie(Ae,1,"reader-tool contents-close svelte-1s55fxa",null,Qe,{"contents-toggle--tour":e(G)}),He=ie(_e,1,"reader-sheet svelte-1s55fxa",null,He,{"reader-sheet--lab":e(ze)}),R(nn,e(c).title),Me.dir=Me.dir,R(Ue,`${e(s).author??""} — ${e(s).license??""}`)},[()=>An(e(s).id)]),L("click",Ce,()=>a(E,!e(E))),L("click",H,V),L("click",Ae,()=>a(E,!1)),g(p,Pe),bn()}hn(["click","pointerdown","pointermove","pointerup","keydown"]);export{No as component,Io as universal};
