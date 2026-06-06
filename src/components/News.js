import React, { useEffect,useState,setState} from 'react'
import Newsitem from './Newsitem'
import Spinner from'./Spinner'
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";
const  News=(props)=> {
  // articles=[
  //   {
  //     "source": { "id": "news24", "name": "News24" },
  //     "author": "Lloyd Burnard",
  //     "title": "'This is the time': Former skipper Van Niekerk backs 'calm' Proteas as World Cup history beckons",
  //     "description": "On Sunday in Dubai, South African cricket will have another opportunity - perhaps their best yet - to win a first-ever cricket World Cup when the Proteas face New Zealand in the T20 showpiece finale.",
  //     "url": "https://www.news24.com/sport/cricket/proteas/is-the-time-former-skipper-van-niekerk-backs-calm-proteas-as-world-cup-history-beckons-20241019",
  //     "urlToImage": "https://cdn.24.co.za/files/Cms/General/d/12320/15bc5e8d86ac45aa8eb943c493bbfc52.jpg",
  //     "publishedAt": "2024-10-19T05:00:43",
  //     "content": "On Sunday in Dubai, South African cricket will have another opportunity - perhaps their best yet - to win a first-ever cricket World Cup when the Proteas face New Zealand in the T20 showpiece finale."
  //   },
  //   {
  //     "source": { "id": "espn-cric-info", "name": "ESPN Cric Info" },
  //     "author": null,
  //     "title": "PCB hands Umar Akmal three-year ban from all cricket | ESPNcricinfo.com",
  //     "description": "Penalty after the batsman pleaded guilty to not reporting corrupt approaches | ESPNcricinfo.com",
  //     "url": "http://www.espncricinfo.com/story/_/id/29103103/pcb-hands-umar-akmal-three-year-ban-all-cricket",
  //     "urlToImage": "https://a4.espncdn.com/combiner/i?img=%2Fi%2Fcricket%2Fcricinfo%2F1099495_800x450.jpg",
  //     "publishedAt": "2020-04-27T11:41:47Z",
  //     "content": "Umar Akmal's troubled cricket career has hit its biggest roadblock yet, with the PCB handing him a ban from all representative cricket for three years after he pleaded guilty of failing to report det… [+1506 chars]"
  //   },
  //   {
  //     "source": { "id": "espn-cric-info", "name": "ESPN Cric Info" },
  //     "author": null,
  //     "title": "What we learned from watching the 1992 World Cup final in full again | ESPNcricinfo.com",
  //     "description": "Wides, lbw calls, swing - plenty of things were different in white-ball cricket back then | ESPNcricinfo.com",
  //     "url": "http://www.espncricinfo.com/story/_/id/28970907/learned-watching-1992-world-cup-final-full-again",
  //     "urlToImage": "https://a4.espncdn.com/combiner/i?img=%2Fi%2Fcricket%2Fcricinfo%2F1219926_1296x729.jpg",
  //     "publishedAt": "2020-03-30T15:26:05Z",
  //     "content": "Last week, we at ESPNcricinfo did something we have been thinking of doing for eight years now: pretend-live ball-by-ball commentary for a classic cricket match. We knew the result, yes, but we tried… [+6823 chars]"
  //   }
  // ];
  const [articles,setArticles]=useState([]);
  const [loading,setLoading]=useState(false);
  const [page,setPage]=useState(1);
  const [totalResults,setTotalResults]=useState(0);

  //   document.title=`${capitalize(props.category)} -NewsHours`;
  // }
  const capitalize=(s)=>
{
    return s[0].toUpperCase() + s.slice(1);
}
document.title=`${capitalize(props.category)} -NewsHours`;
  const  update=async()=>{
  props.setProgress(10);
   let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=8b84efc178b1476fb08443ca34fa938e&page=${page}&pagesize=${props.size}`;
  setLoading(true);
   let data = await fetch(url);
   props.setProgress(30);
   let parsedata= await data.json();
   props.setProgress(70);
   setArticles(parsedata.articles);
   setTotalResults(parsedata.totalResults);
   setPage(page+1);
   setLoading(false);
  
console.log(parsedata);
props.setProgress(100);
  }
  useEffect(()=>{
   update();
  },[])

  
  // nextclick = async ()=> {
  
  //     setState({loading:true})
  //     let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=8b84efc178b1476fb08443ca34fa938e&page=${state.page+1}&pagesize=${props.size}`;
  //     let data = await fetch(url);
  //     let parsedata= await data.json();
  //     setState({
  //       page:state.page+1,
  //       articles : parsedata.articles,
  //     loading: false});
  //  console.log(parsedata);
      
     
  // }
//   prevclick = async ()=> {
//     let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=8b84efc178b1476fb08443ca34fa938e&page=${state.page-1}&pagesize=${props.size}`;
//     let data = await fetch(url);
//     let parsedata= await data.json();
//     setState({
//       page:state.page-1,
//       articles : parsedata.articles});
//  console.log(parsedata);
   
// }

const fetchMoreData= async ()=>{
// setstate({
//   page:state.page+1
// });
const url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=8b84efc178b1476fb08443ca34fa938e&page=${page}&pagesize=${props.size}`;
setLoading(true);
let data = await fetch(url);
let parsedata= await data.json();
setArticles(articles.concat(parsedata.articles))
setPage(page+1);
setTotalResults(parsedata.totalResults);
setLoading(false);

console.log(parsedata);

}


    
    return (
    <>
      <h1 className="text-center">{capitalize(props.category)}-NewsHours</h1>
      <h1 className="text-center">{capitalize(props.category)}-NewsHours</h1>
       {/* {state.loading && <Spinner/>} */}
      {/* <div className="column"> */}
     <div className="conatiner2">
      <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults}
          loader={<Spinner/>}
          style={{overflow:'hidden'}}
        >
      {/* {state.loading && <Spinner/>} */}
     
        <div className="container">
       
        <div className="row">
          { articles.map((element)=>{
           return <div className="col-md-4 " key={element.url}>
           <Newsitem title={element.title?element.title.slice(0,45 ):" "} discription={element.description?element.description.slice(0,88):" "} imageurl={element.urlToImage?element.urlToImage : "data:image/png;base64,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"} newsurl={element.url}  authors={element.author} time={element.publishedAt}/>
             </div>
          })};
        
      </div>
      
      </div>
      </InfiniteScroll>
      </div>
      {/* </div> */}
      {/* <div className="container d-flex justify-content-between">
      <button type="button" className="btn btn-dark "  disabled={state.page<=1}onClick={prevclick}>Previous</button>
      <button type="button" className="btn btn-dark" disabled={state.page+1>Math.ceil(state.totalResults/5)}onClick={nextclick}>Next</button>
      </div> */}
      </>
    )

}
News.defaultProps={
  country:"us",
  size:"6",
  category:"general"
  
  }
  News.propTypes ={
    country :PropTypes.string,
    size:PropTypes.number,
    category:PropTypes.string
  }

export default News