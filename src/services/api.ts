import axios from 'axios';
import UseSwr, { SWRConfiguration } from 'swr';

const fetcher = <D>({url, params}: {url: string, params: D}) => {
  return axios.get(url, { 
    params, 
  }).then(res => {
    return res.data;
  }).catch(err => {
    console.log(err);
    throw err;
  });
}

interface GetOptions<D> {
  data?: D;
  swrOptions?: SWRConfiguration
}

export const getSwr = <T,D = unknown>(url: string, options?: GetOptions<D> ) => {
  return UseSwr<T, D>([url], ([url]) => fetcher({
    url,
    params: options?.data,
  }), options?.swrOptions);
}