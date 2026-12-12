/*
Constants can be created if component contains multiple complex objects or arrays, 
to avoid repeatedly writing the same objects or arrays in the component.
*/
export const cardSteps = [
    {
        id: 'guid',
        title: 'Subscription',
        description: 'Description for subscription step',
    },
    {
        id: 'guid 2',
        title: 'Roles',
        description: 'Description for roles step',
    },
    {
        id: 'guid 3',
        title: 'Configurations',
        description: 'Description for configurations step',
    }
]

/*
constants can be created if it will use as default values for the component, 
to maintain consistency of default values.
*/ 
export const MIN_SEARCH_TERM = 3;