import { tweetsData as tweetss } from './data.js'
import { v4 as uuidv4 } from 'https://jspm.dev/uuid';

let dataTweets = JSON.parse(localStorage.getItem('dataTweets')) || tweetss

document.addEventListener('click', function(e){
    if(e.target.dataset.like){
       handleLikeClick(e.target.dataset.like) 
    }
    else if(e.target.dataset.retweet){
        handleRetweetClick(e.target.dataset.retweet)
    }
    else if(e.target.dataset.reply){
        handleReplyClick(e.target.dataset.reply)
    }
    else if(e.target.id === 'tweet-btn'){
        handleTweetBtnClick()
    }
    else if(e.target.dataset.replyBtn){
        handleReplyBtnClick(e.target.dataset.replyBtn)
    }
    else if(e.target.dataset.delete){
        handleDeleteClick(e.target.dataset.delete)
    }
})
  
function handleDeleteClick(tweetId){
    const dataTweets = dataTweets.filter(function(tweet){
        return tweet.uuid !== tweetId
    })

    render()
}

function handleReplyBtnClick(tweetId){
    const targetReplyObj = dataTweets.filter(function(tweet){
        return tweet.uuid === tweetId
    })[0].replies

    const replyValue = document.getElementById(`reply-textarea-${tweetId}`).value

    if (replyValue){
        let replyObj = {
                    handle: `@scrimba`,
                    profilePic: `images/scrimbalogo.png`,
                    tweetText: replyValue
                }

        targetReplyObj.push(replyObj)
        
        render()
        document.getElementById(`replies-${tweetId}`).classList.toggle('hidden')
    }

}

function handleLikeClick(tweetId){ 
    const targetTweetObj = dataTweets.filter(function(tweet){
        return tweet.uuid === tweetId
    })[0]

    if (targetTweetObj.isLiked){
        targetTweetObj.likes--
    }
    else{
        targetTweetObj.likes++ 
    }
    targetTweetObj.isLiked = !targetTweetObj.isLiked
    render()
}

function handleRetweetClick(tweetId){
    const targetTweetObj = dataTweets.filter(function(tweet){
        return tweet.uuid === tweetId
    })[0]
    
    if(targetTweetObj.isRetweeted){
        targetTweetObj.retweets--
    }
    else{
        targetTweetObj.retweets++
    }
    targetTweetObj.isRetweeted = !targetTweetObj.isRetweeted
    render() 
}

function handleReplyClick(replyId){
    document.getElementById(`replies-${replyId}`).classList.toggle('hidden')
}

function handleTweetBtnClick(){
    const tweetInput = document.getElementById('tweet-input')

    if(tweetInput.value){
        dataTweets.unshift({
            handle: `@Scrimba`,
            profilePic: `images/scrimbalogo.png`,
            likes: 0,
            retweets: 0,
            tweetText: tweetInput.value,
            replies: [],
            isLiked: false,
            isRetweeted: false,
            uuid: uuidv4()
        })
    render()
    tweetInput.value = ''
    }

}

function getFeedHtml(){
    let feedHtml = ``
    
    dataTweets.forEach(function(tweet){
        
        let likeIconClass = ''
        
        if (tweet.isLiked){
            likeIconClass = 'liked'
        }
        
        let retweetIconClass = ''
        
        if (tweet.isRetweeted){
            retweetIconClass = 'retweeted'
        }
        
        let repliesHtml = ''
        let enterRepliesHtml = `
        <div class="tweet-input-reply">
            <div class="tweet-input-reply-inner">
                <img src="images/scrimbalogo.png" class="profile-pic">
                <textarea 
                placeholder="Reply ${tweet.handle}" 
                class="reply-textarea"
                id="reply-textarea-${tweet.uuid}"></textarea>
            </div>
            <button 
            class="reply-button" 
            data-reply-btn="${tweet.uuid}">Reply</button>
        </div>
        `
        
        if(tweet.replies.length > 0){
            tweet.replies.forEach(function(reply){
                repliesHtml+=`
<div class="tweet-reply">
    <div class="tweet-inner">
        <img src="${reply.profilePic}" class="profile-pic">
            <div>
                <p class="handle">${reply.handle}</p>
                <p class="tweet-text">${reply.tweetText}</p>
            </div>
        </div>
</div>
`
            })
        }
        
          
        feedHtml += `
<div class="tweet">
    <div class="tweet-inner">
        <img src="${tweet.profilePic}" class="profile-pic">
        <div>
            <p class="handle">${tweet.handle}</p>
            <p class="tweet-text">${tweet.tweetText}</p>
            <div class="tweet-details">
                <span class="tweet-detail">
                    <i class="fa-regular fa-comment-dots"
                    data-reply="${tweet.uuid}"
                    ></i>
                    ${tweet.replies.length}
                </span>
                <span class="tweet-detail">
                    <i class="fa-solid fa-heart ${likeIconClass}"
                    data-like="${tweet.uuid}"
                    ></i>
                    ${tweet.likes}
                </span>
                <span class="tweet-detail">
                    <i class="fa-solid fa-retweet ${retweetIconClass}"
                    data-retweet="${tweet.uuid}"
                    ></i>
                    ${tweet.retweets}
                </span>
            </div>   
        </div>    
        <p class="delete-btn" data-delete=${tweet.uuid}>x</p>        
    </div>
    <div class="hidden" id="replies-${tweet.uuid}">
        ${repliesHtml}
        ${enterRepliesHtml}
    </div>   
</div>
`
   })
   return feedHtml 
}

function render(){
    localStorage.setItem('dataTweets', JSON.stringify(dataTweets)) // -> ini ngambil data.js -> setiap perubahan pasti masuk karena semua terender di function2 yang click reply blablabla
    document.getElementById('feed').innerHTML = getFeedHtml() // 
}

render()

