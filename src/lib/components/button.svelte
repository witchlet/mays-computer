<script lang="ts">
    let {buttonText = 'click me Bro ❤️'} =$props();
</script>

<button class="btn" >{buttonText}</button>

<style>
    .btn {
        padding: 8px 16px;
        background: blue;
        color: white;
        border: none;
        border-radius: 4px;
    }
</style>
