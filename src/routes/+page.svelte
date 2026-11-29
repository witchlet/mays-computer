<script lang="ts">
    import Button from "../lib/components/button.svelte";
    let message = "Hello World";
    console.log(message);

    let count: number = $state(0);
    let total: number = $state(0);
    let double: number = $derived(count * 2);
    let isLoading: boolean = $state(true);
    
    $effect( () => {
        console.log(`updated value of count is: ${count}`);
    });

    // $effect( () => {
    //     total += count;
    // })

    function increment() {
        count++;
        total += count;
    }
    function reset() {
    count = 0;
    // total = 0;
    }

    setTimeout(() => {
        isLoading = false;
    }, 2000);
</script>

<h1>Hello, {message}!</h1>

<div class="center">
    <button onclick = {increment} >increment</button>
    <button onclick = {reset} >reset</button>
    <Button />
    <Button buttonText="hawk tuah bro!"/>
</div>

{#if isLoading}
    <p>LOADING!!!@</p>
{:else}
    <div>
        <p> count: {count}</p>
        <p> double: {double}</p>
        <p> total: {total}</p>
        <p> next total: {total + count + 1}</p>     
    </div>
{/if}


<style>
    h1 {
        color: blue;
    }

    .center {
        position: fixed;
        top: 0;
        left: 0;
        height: 100vh;
        width: 100vw;

        display: flex;
        align-items: center;
        justify-content: center;
    }
</style>
