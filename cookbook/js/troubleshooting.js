/***********************************************************************
 * variables for dynamic content
 **********************************************************************/
const recipeNames = [];
const mealPrepRecipes = [
    {
        recipeName: "reset-wordpress-password",
        categories: "wordpress, infinityfree",
        pageCount: 1,
        hasLocalProject: false,
    },
    {
        recipeName: "wordpress-caching",
        categories: "wordpress, pantheon",
        pageCount: 1,
        hasLocalProject: false,
    },
    {
        recipeName: "endless-push",
        categories: "github",
        pageCount: 1,
        hasLocalProject: false,
    },
    {
        recipeName: "endless-deploy",
        categories: "github",
        pageCount: 1,
        hasLocalProject: false,
    },
];
const categories = [
    {
        label: "WordPress",
        value: "wordpress",
    },
    {
        label: "GitHub",
        value: "github",
    },
    {
        label: "InfinityFree",
        value: "infinityfree",
    },
    {
        label: "Pantheon",
        value: "pantheon",
    },
];
const ROOT_RECIPE_FOLDER = "troubleshooting";
const IS_DYNAMIC_LOAD = true;

// load cookbook.js immediately after this file