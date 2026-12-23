import hive from "eslint-config-hive";

export default [
    {
        ignores: ["dist/**"]
    },
    ...hive,
    {
        rules: {
            "no-unused-vars": [
                "error",
                {
                    args: "none",
                    vars: "all",
                    caughtErrors: "none",
                    ignoreRestSiblings: true
                }
            ]
        }
    }
];
