import React from 'react'

const page = () => {
  return (
    <body>
    <div className="root">
        <div className="headerComponent">
            <span className="headerText"> Source: Amazon</span>
        </div>
        <div className="mainComponent">
            <div className="topNavBar">
                <div className="button1"></div>
                <div className="searchBar"></div>
                <div className="buttons">
                    <div className="button1"></div>
                    <div className="button1"></div>
                </div>
            </div>
            <div className="contentArea">
                <div className="leftContentArea">
                    <div className="sideImageContainer">
                        <div className="sideImageBordered"></div>
                        <div className="sideImage"></div>
                        <div className="sideImage"></div>
                        <div className="sideImage"></div>
                    </div>
                    <div className="mainImage"></div>
                </div>
                <div className="rightContentArea">
                    <div className="firstLine"></div>
                    <div className="secondLine"></div>
                    <div className="thirdLine"></div>
                    <div className="fourthLine"></div>
                    <div className="fifthLine"></div>
                    <div className="sixthLine"></div>
                    <div className="seventhLine"></div>
                    <div className="card1">
                        <div className="firstButton"></div>
                        <div className="buttons2">
                            <div className="borderedButton"></div>
                            <div className="nonBorderedButton"></div>
                            <div className="nonBorderedButton"></div>
                            <div className="nonBorderedButton"></div>
                        </div>
                    </div>
                    <div className="card1">
                        <div className="firstButton"></div>
                        <div className="buttons2">
                            <div className="nonBorderedButton"></div>
                            <div className="borderedButton"></div>
                            <div className="nonBorderedButton"></div>
                            <div className="nonBorderedButton"></div>
                        </div>
                    </div>
                    <div className="endBar">
                        <div className="endBar1"></div>
                        <div className="endBar2"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
  )
}

export default page