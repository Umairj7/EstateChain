import { BrowserProvider, Contract, JsonRpcProvider, FetchRequest, FallbackProvider, isAddress, formatEther } from 'ethers';
export const ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '0xB855A9b4Bf8B2A5A874FBAfA208CbDE59845c07a';
export const RPC = import.meta.env.VITE_RPC_URL || 'https://avalanche-fuji-c-chain-rpc.publicnode.com';
export const ABI = [
 'event Registered(string id,address indexed submitter,bytes32 documentHash)',
 'event Reviewed(string id,uint8 status)',
 'function authority() view returns (address)',
 'function register(string id,string title,string location,string kind,bytes32 documentHash)',
 'function review(string id,bool approve)',
 'function getProperty(string id) view returns (tuple(string id,string title,string location,string kind,bytes32 documentHash,address submitter,uint256 timestamp,uint8 status))',
 'function count() view returns (uint256)',
 'function getIds(uint256 offset,uint256 limit) view returns (string[])',
 'function matches(string id,bytes32 hash) view returns (bool)'
];
export type Property = {id:string;title:string;location:string;kind:string;documentHash:string;submitter:string;timestamp:bigint;status:bigint};
export const configured = isAddress(ADDRESS) && !/^0x0{40}$/i.test(ADDRESS);
const endpoints=Array.from(new Set([RPC,'https://avalanche-fuji-c-chain-rpc.publicnode.com','https://api.avax-test.network/ext/bc/C/rpc']));
const providers=endpoints.map((url,i)=>{const request=new FetchRequest(url);request.timeout=7000;return {provider:new JsonRpcProvider(request,43113,{batchMaxCount:1}),priority:i+1,stallTimeout:1200,weight:1};});
const rpc=new FallbackProvider(providers,43113,{quorum:1});
export async function reader(){ if(!configured) throw new Error('Set VITE_CONTRACT_ADDRESS in .env first.'); if(await rpc.getCode(ADDRESS)==='0x') throw new Error('No contract found at this address on Fuji.'); return new Contract(ADDRESS,ABI,rpc); }
function wallet(){ const e=(window as any).ethereum; if(!e) throw new Error('Install MetaMask in your browser.'); return e; }
export async function connect(){ const e=wallet(); await e.request({method:'eth_requestAccounts'}); try { await e.request({method:'wallet_switchEthereumChain',params:[{chainId:'0xa869'}]}); } catch(err:any){ if(err.code!==4902) throw err; await e.request({method:'wallet_addEthereumChain',params:[{chainId:'0xa869',chainName:'Avalanche Fuji C-Chain',rpcUrls:[RPC],nativeCurrency:{name:'Avalanche',symbol:'AVAX',decimals:18}}]}); }
 const provider=new BrowserProvider(e); if((await provider.getNetwork()).chainId!==43113n) throw new Error('Switch to Fuji testnet.'); const signer=await provider.getSigner(); const address=await signer.getAddress(); return {signer,address,balance:formatEther(await provider.getBalance(address))}; }
export async function writer(){ await reader(); const {signer}=await connect(); return new Contract(ADDRESS,ABI,signer); }
export async function fingerprint(file:File){ const bytes=await crypto.subtle.digest('SHA-256',await file.arrayBuffer()); return '0x'+Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join(''); }
export function errorText(e:unknown){ const x=e as any; return x?.shortMessage || x?.reason || x?.message || String(e); }
