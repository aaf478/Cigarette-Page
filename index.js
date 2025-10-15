let express = require("express");
let app = express();

let cigarettes = {
    "data": [
        {
            name: "raison french yogo",
            info: "Raison French Yogo is a brand of cigarettes, manufactured by the South Korean company KT&G. The 'French Yogo' variety is known for having a specific formulation with 1mg of something (likely tar or nicotine), designed to be a lighter option and targeted at smokers who prefer less intense cigarettes. However, information suggesting it provides 'relief' for gastrointestinal issues is inaccurate and potentially misleading, as these are tobacco products and not a medicine or health supplement."
        },
        {
            name: "marlboro gold",
            info: "Marlboro Gold cigarettes are a type of cigarette with a milder, smoother flavor compared to Marlboro Reds, offering a full-flavored experience with a lighter strength. They are made from a blend of premium American Virginia tobacco and are a popular choice for smokers who prefer a classic taste. While the specific nicotine and tar yields can vary by product and location, Marlboro Gold is generally considered to be a lighter cigarette, with some versions containing about (0.7)mg of nicotine and (7)mg of tar per cigarette."
        },
        {
            name: "marlboro silver",
            info: "Marlboro Silver is an ultra-light cigarette known for its milder flavor and lower tar and nicotine content compared to full-flavored brands like Marlboro Red. It is a lighter smoking option with a smoother experience and a balanced, mellow taste. The 'Silver' designation in the Marlboro family typically signifies a lighter variant."
        },
        {
            name: "marlboro red",
            info: "Marlboro Red is the full-flavor, flagship cigarette brand from Marlboro, known for its strong, rich tobacco taste and high nicotine content. It is the best-selling cigarette in the U.S., distinguished by its red and white packaging and associated with the iconic 'Marlboro Man' marketing campaign from the 1950s. The 'Red' name is a consumer shorthand that emerged after the brand was rebranded with red packaging in 1954."
        },
        {
            name: "american spirit turquoise",
            info: "American Spirit Turquoise cigarettes are a full-bodied variety made with 100% U.S. grown organic tobacco and no additives. Like all American Spirit products, they are marketed as 'natural' and premium, a marketing strategy that has been criticized for being potentially misleading."
        },
        {
            name: "american spirit yellow",
            info: "Yellow Box refers to a variety of additive-free cigarettes. These cigarettes are known for using only tobacco and water. Brand: NATIVE AMERICAN SPIRIT. Content: Varies by pack."
        },
        {
            name: "american spirit light blue",
            info: "American Spirit Light Blue cigarettes are known as the original blend and are marketed as 100% additive-free, toasted, and made with whole-leaf natural tobacco. While they are perceived by some as a milder or safer option due to the color, this is a misconception; the risks of smoking remain identical to other brands, and the 'Light Blue' color was adopted after a 2010 ban on terms like 'light' or 'mild'. They offer a smooth, rich, and balanced flavor, appealing to those who prefer a milder smoking experience without the use of added chemicals."
        },
        {
            name: "black devil",
            info: "Black Devil is a brand of cigarettes known for its black color and variety of flavors, which can include notes of coffee, vanilla, and mint. The cigarettes often have a luxurious appearance, featuring a black-coated cigarette paper, a white-lettered name on the filter, and a gold ring. Flavors are incorporated into the paper, tobacco, or filter to create a smooth taste with mild notes of the specified flavor."

        },
        {
            name: "camel crush",
            info: "Camel Crush cigarettes are known for their innovative and distinctive feature of a built-in menthol capsule within the filter. Camel Crush delivery in Los Angeles Smokers have the option to crush the capsule, releasing a burst of menthol flavor that transforms the taste of the cigarette."
        },
        {
            name: "parliament",
            info: "Parliament is an American brand of cigarettes, owned by Philip Morris USA domestically and Philip Morris International internationally, known for its signature recessed filter. This unique filter is designed to keep tar and nicotine off your lips and is marketed as a 'clean' and smooth smoking experience. Parliament is positioned as a premium brand, and variations like Blue and White 100's offer different flavor profiles and tar/nicotine levels, with Parliament Silver being a milder option."
        }
    ]
}

app.get('/', (req, res) => {
    res.send("SOME CIGARETTES I'VE INTERACTED WITH");
})

app.use('/', express.static('public'));

app.get('/about', (req, res) => {
    res.send("INFO ABOUT CIGARETTES");
})


// app.get('/cigarettes', (req, res) => {
//     res.json(cigarettes);
// })

// app.get('/cigarettes', (req, res) => {
//     // query parameter
//     const brand = req.query.brand;
    
//     if (brand) {
//         // Filter cigarettes that contain the brand name
//         const filtered = cigarettes.data.filter(cig => 
//             cig.name.toLowerCase().includes(brand.toLowerCase())
//         );
        
//         if (filtered.length > 0) {
//             res.json({ data: filtered });
//         } else {
//             res.json({ status: "no cigarettes found for that brand" });
//         }
//     } else {
//         // If no query parameter, return all data
//         res.json(cigarettes);
//     }
// })

app.get('/cigarettes', (req, res) => {
    const { brand, type } = req.query;
    let results = cigarettes.data;
    
    // Filter by brand if provided
    if (brand) {
        results = results.filter(cig => 
            cig.name.toLowerCase().includes(brand.toLowerCase())
        );
    }
    
    // Filter by type/keyword if provided
    if (type) {
        results = results.filter(cig => 
            cig.info.toLowerCase().includes(type.toLowerCase())
        );
    }
    
    if (results.length > 0) {
        res.json({ data: results });
    } else {
        res.json({ status: "no cigarettes found matching your criteria" });
    }
})

app.get('/cigarettes/:cigarette', (req, res) => {
    console.log(req.params.cigarette);
    let user_cigarette = req.params.cigarette;
    let user_obj;
    for (let i = 0; i < cigarettes.data.length; i++) {
        if (user_cigarette == cigarettes.data[i].name) {
            user_obj = cigarettes.data[i];
        }
    }
    console.log(user_obj);
    if(user_obj) {
        res.json(user_obj);
        } else {
            res.json({status: "info not present"});
        }
})

app.listen(3000, () => {
    console.log("listening at localhost:3000")
})